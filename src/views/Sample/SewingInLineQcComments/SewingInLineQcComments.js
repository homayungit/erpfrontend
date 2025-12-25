import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory, useParams } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { Controller, useForm } from "react-hook-form";
import { clone } from "../../../CommonFunction";
import TextBox from "../PatternCheck/components/TextBox";
import CheckBox from "../PatternCheck/components/CheckBox";
import DateTime from "../PatternCheck/components/DateTime";
import Select from "react-select";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import ImageBaseURL from "src/axios/ImageUrl";

function SewingInLineQcComments() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { Id, RequisitionNo } = useParams();

  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }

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
  const [value, setValue] = React.useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const [sizeBlinkCount, setSizeBlinkCount] = useState(0);
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);
  const loadRequisitionDetails = () => {
    return instance
      .post(
        `sample/get_requisitiondetails_view_by_styleid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        debugger;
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

  const loadItem = (styleid) => {
    return instance
      .post(`sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => {
        setItemOption(res.data.res);
        loadGmtType(styleid, res.data.res[0].value);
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
  const [gmtTypeOption, setGmtTypeOption] = useState([]);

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
                  "No Wash Recipe"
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

  function blink(selector) {
    $(selector).fadeOut(1800, function () {
      $(this).fadeIn(1800, function () {
        blink(this);
      });
    });
    $(selector).css({
      backgroundColor: "#b83030",
      padding: "2px",
      color: "white",
    });
    // $(selector).css("background-color", "#b83030");
    // $(selector).css("padding", "2px");
    // $(selector).css("color", "white");
  }
  blink(".blink");

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const tableStyle = {
    fontSize: "14px",
  };
  const workFlow = {
    name: `Sample Inline QC Comments`,
    id: 14,
  };
  const checkList = {
    name: `Sample Inline QC Comments`,
    id: 4,
  };
  const listClasses = "list-inline-item p-2 text-white rounded";

  const [data, setData] = useState([]);
  const [markerData, setMarkerData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [passFail, setPassFail] = useState(null);

  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });

  const [qrCodeOption, setQrCodeOption] = useState([]);
  const [selectedQrCode, setSelectedQrCode] = useState({ label: "", value: 0 });

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  // const [sampleRequsition, setSampleRequsition] = useState({
  //   requisitionDate: "",
  //   SampleType: "",
  //   ShortName: "",
  //   RequisitionNo: "",
  //   buyerId: "",
  //   buyer: "",
  //   brand: "",
  //   Year: "",
  //   season: "",
  //   Style: "",
  //   Article: "",
  //   smv: "",
  //   ItemName: "",
  //   Model: "",
  //   StyleStatus: "",
  //   BuyerTentativeDate: "",
  //   stage: "",
  //   trimcarddate: "",
  //   materialdate: "",
  //   Remarks: "",
  //   sizeDetails: [],
  //   printDetails: [],
  //   washDetails: [],
  //   embroideryDetails: [],
  //   pictures: [],
  // });
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const backToList = () => {
    history.goBack();
    reset();
  };

  const loadColorOptions = (ReqId) => {
    instance
      .post(
        `sample/get_smp_sewing_input_color_by_req_id/${encodeURIComponent(
          ReqId
        )}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const handleChangeColor = async (ReqId, colorid) => {
    debugger;
    // setSelectedSize({ label: "", value: 0 });
    // setSelectedQrCode({ label: "", value: 0 });
    // setQrCodeOption([]);
    await instance
      .post(
        `sample/get_smp_sewing_input_size_by_req_id_color/${encodeURIComponent(
          ReqId
        )}/${encodeURIComponent(colorid)}`
      )
      .then((res) => setSizeOption(res.data.res));
  };

  const handleChangeSize = async (ReqId, colorid, sizeid) => {
    setSelectedQrCode({ label: "", value: 0 });
    var season = season;
    await instance
      .post(
        `sample/get_smp_sewing_input_qrcode_by_req_id_color_size/${encodeURIComponent(
          ReqId
        )}/${encodeURIComponent(colorid)}/${encodeURIComponent(sizeid)}`
      )
      .then((res) => setQrCodeOption(res.data.res));
  };

  // Handle Checkbox
  const handelChangeIsFinalCheckBox = (e) => {
    // debugger;
    if (e.target.id == "flexRadioFail") {
      setPassFail(0);
      document.getElementById("flexRadioPass").checked = false;
    } else if (e.target.id == "flexRadioPass") {
      setPassFail(1);
      document.getElementById("flexRadioFail").checked = false;
    } else {
      setPassFail(null);
    }
  };

  const postAllData = () => {
    if (data.length > 0) {
      var masterData = [];
      data.map((checklist) => {
        checklist.groupsoptions.map((groups, grpIdx) => {
          groups.options.map((option, optnIdx) => {
            var newData = {};
            if (
              (option.optiontype === "TextBox" && option.text) ||
              (option.optiontype === "TextBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;

              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.datetime = null;
              newData.text = option.text ? option.text : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "CheckBox" && option.checked) ||
              (option.optiontype === "CheckBox" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.datetime = null;
              newData.text = null;
              newData.check = option.checked;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              // newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }

            if (
              (option.optiontype === "DateTime" && option.datetime) ||
              (option.optiontype === "DateTime" &&
                option.patternChecklistId !== 0)
            ) {
              newData.id = option.patternChecklistId
                ? option.patternChecklistId
                : 0;
              newData.reqid = Id;
              newData.workflowid = workFlow.id;
              newData.workflowname = workFlow.name;
              newData.checklisttypeid = checkList.id;
              newData.passfail = passFail >= 0 ? passFail : null;
              newData.checklistid = checklist.checklistid;
              newData.groupid = groups.groupid;
              newData.optionid = option.optionid;
              newData.check = null;
              newData.text = null;
              newData.datetime = option.datetime ? option.datetime : null;
              // newData.datetime = option.datetime
              // ? option.datetime.substring(0, 10)
              // : null;
              newData.userid = globalValue.userid;
              newData.adloginid = globalValue.adloginid;
              //  newData.comments = checklist.comments ? checklist.comments : null;
              masterData.push(Object.assign(newData));
            }
          });
        });
      });

      // debugger;
      if (masterData.length > 0) {
        for (const data of masterData) {
          data.qrcode = selectedQrCode.label;
          data.qctype = "Inline QC";
        }
        instance
          .post(
            "sample/AddUpdateSewingLineQcComment",
            JSON.stringify(masterData)
          )
          .then((res) => {
            var response = res.data.res;

            if (parseInt(response) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                // setPassFail(0);
                setData([]);
                GetByID(Id);
                // getPatternDataByID(Id);
                GetAllCheckList(selectedQrCode.label);
                // resetForm();
                // resetFinalData();
              }, 2200);
            } else {
              toast.error(`Data not saved!!!`);
            }
          });
      } else {
        toast.error("Please enter required data first!");
      }
    } else {
      toast.error("No data found!");
    }
  };

  useEffect(() => {
    // getCheckList();
    loadRequisitionDetails();
    GetUserDeletepermission();
  }, [page]);

  useEffect(() => {
    GetByID(Id);
    // getPatternDataByID(Id);
    loadColorOptions(Id);
  }, [Id]);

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

  // const getPatternDataByID = async (Id) => {
  //   // debugger;
  //   return instance
  //     .post(`sample/get_pattern_by_id/${parseInt(Id)}/${2}`)
  //     .then((res) => {
  //       // debugger;
  //       var result = JSON.parse(res.data.res);

  //       // setSampleRequsition({
  //       //   requisitionDate: result[0].requisitionDate,
  //       //   SampleType: result[0].SampleType,
  //       //   ShortName: result[0].ShortName,
  //       //   RequisitionNo: result[0].RequisitionNo,
  //       //   buyerId: result[0].buyerid,
  //       //   buyer: result[0].buyer,
  //       //   brand: result[0].brand,
  //       //   Year: result[0].Year,
  //       //   season: result[0].season,
  //       //   Style: result[0].Style,
  //       //   Article: result[0].Article,
  //       //   smv: result[0].smv,
  //       //   ItemName: result[0].ItemName,
  //       //   Model: result[0].Model,
  //       //   StyleStatus: result[0].StyleStatus,
  //       //   BuyerTentativeDate: result[0].BuyerTentativeDate,
  //       //   stage: result[0].stage,
  //       //   trimcarddate: result[0].trimcarddate,
  //       //   materialdate: result[0].materialdate,
  //       //   Remarks: result[0].Remarks,
  //       //   sizeDetails: result[0].sizeDetails,
  //       //   printDetails: result[0].printDetails,
  //       //   washDetails: result[0].washDetails,
  //       //   embroideryDetails: result[0].embroideryDetails,
  //       //   pictures: result[0].documentDetails,
  //       // });

  //       // setMarkerData(result);
  //     });
  // };

  const GetAllCheckList = async (qrcode) => {
    setData([]);
    setPassFail(null);
    // debugger;
    return instance
      .post(
        `sample/get_all_checklist_for_sewing_line_qc/${encodeURIComponent(
          parseInt(Id)
        )}/${encodeURIComponent(4)}/${encodeURIComponent(qrcode)}`
      )
      .then((res) => {
        // debugger;
        try {
          var result = JSON.parse(res.data.res);
          result?.forEach((master) => {
            // debugger;
            master.userid = globalValue.userid;
            master.adloginid = globalValue.adloginid;
            master.groupsoptions.forEach((details) => {
              details.options = JSON.parse(details.options);
            });
          });
          setData(clone(result));
          setPassFail(result[0]?.passfail);
        } catch (err) {
          console.log(err.message);
          //   toast.error("No Checklist found...!");
        }
      });
  };

  const GetUserDeletepermission = async () => {
    // debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const Search = (e) => {
    // debugger;
    e.preventDefault();
    var param = $("#search").val() === undefined ? 0 : $("#search").val();

    let newArray = data.filter((el) => {
      return param === ""
        ? el
        : el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   if (param === "") {
      //     return el;
      //   } else {
      //     return el.checklistname.toUpperCase().includes(param.toUpperCase());
      //   }
    });
    setFilteredData(newArray);
  };

  const AddNew = () => {
    history.push("/smp/setup/check-list-create");
  };

  const handleEdit = (row) => {
    const id = row.checklistid;
    history.push({
      pathname: "/smp/setup/check-list-edi/" + id,
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div
          className="form-row"
          style={{
            // backgroundColor: "#DADBDD",
            backgroundColor: "#b6e2b6",
            borderRadius: "4px",
            marginBottom: "5px",
            paddingTop: "10px",
          }}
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

          {/* <TabPanel value={value} index={0} dir={theme.direction}> */}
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
        </div>
        <div className="row">
          <div className="col-md-12  ">
            <ul className="list-inline m-0 float-right">
              <li
                className={`${listClasses} ${
                  data[0]?.passfail === 1
                    ? "bg-success"
                    : data[0]?.passfail === 0
                    ? "bg-danger"
                    : "bg-warning"
                } bg-danger`}
              >
                <label className="font-weight-bold">Status :</label>
                <label className="font-weight-bold  pl-2">
                  {data[0]?.passfail === 1
                    ? "Pass"
                    : data[0]?.passfail === 0
                    ? "Fail"
                    : "None"}
                </label>
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={(e) => {
                    backToList();
                  }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Back"
                >
                  <i className="fa fa-arrow-left"> </i>
                </button>
              </li>
            </ul>
          </div>
          <div className="col-md-2"></div>
        </div>
        <div className="form-row pt-2">
          <div className="form-group col-md-2">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Color:</label>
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
                      options={colorOption}
                      onChange={(e) => {
                        handleChangeColor(Id, e.value);
                        setSelectedColor({
                          label: e.label,
                          value: e.value,
                        });
                        // loadDataList(
                        //   e.value,
                        //   0,
                        //   0,
                        //   fromdate,
                        //   selectedReq.value
                        // );
                      }}
                      value={{
                        value: selectedColor.value,
                        label: selectedColor.label,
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
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Size:
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={sizeOption}
                        onChange={(e) => {
                          setSelectedSize({
                            label: e.label,
                            value: e.value,
                          });
                          handleChangeSize(Id, selectedColor.value, e.value);
                          // loadDataList(
                          //   selectedBuyer.value,
                          //   e.value,
                          //   0,
                          //   fromdate,
                          //   selectedReq.value
                          // );
                        }}
                        value={{
                          value: selectedSize.value,
                          label: selectedSize.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-group col-md-2">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  QR Code :
                </label>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={qrCodeOption}
                        onChange={(e) => {
                          setSelectedQrCode({
                            label: e.label,
                            value: e.value,
                          });
                          GetAllCheckList(e.label);
                          // loadDataList(
                          //   selectedBuyer.value,
                          //   selectedSeason.value,
                          //   e.value,
                          //   fromdate,
                          //   selectedReq.value
                          // );
                        }}
                        value={{
                          value: selectedQrCode.value,
                          label: selectedQrCode.label,
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <br />
        <>
          <div className="table-responsive">
            <table
              className="table table-striped "
              style={{
                display: "block",
                // height: "70vh",
                width: "100%",
                overflowY: "auto",
                overflowX: "auto",
                borderBottom: "2px solid gray",
              }}
            >
              {data.length > 0 ? (
                <thead
                  className="table-primary"
                  style={{
                    position: "sticky",
                    top: 0,
                    color: "black",
                  }}
                >
                  <tr>
                    <th style={tableStyle} scope="col">
                      SL
                    </th>
                    <th className="w-auto" style={tableStyle} scope="col">
                      Checklist Name
                    </th>
                    <th className="w-auto" style={tableStyle} scope="col">
                      Type
                    </th>
                    <th className="w-50" style={tableStyle} scope="col">
                      Groups/NON Group
                    </th>

                    {/* <th className="w-auto" style={tableStyle} scope="col">
                    Comments
                  </th> */}
                  </tr>
                </thead>
              ) : (
                ""
              )}
              {data.length > 0 ? (
                <tbody>
                  {data?.map((elem, idx) => {
                    return (
                      <tr>
                        <th style={tableStyle} scope="row">
                          {idx + 1}
                        </th>
                        <td style={tableStyle}>{elem.checklistname}</td>
                        <td style={{ fontSize: "14px" }}>
                          {elem.checklisttype}
                        </td>
                        <td>
                          {elem.groupsoptions.length > 0 &&
                            elem.groupsoptions.map((elm, idx2) => {
                              // debugger;
                              if (
                                elm.groupserial === 0 ||
                                elm.groupname === ""
                              ) {
                                return (
                                  <div>
                                    <div className="table-responsive">
                                      <table className="table table-striped table-light">
                                        <tbody>
                                          <tr>
                                            <td className="d-flex align-items-center">
                                              {elm.options.length > 0 &&
                                                elm.options.map((el, idx3) => {
                                                  return (
                                                    <ul className="list-inline m-0 float-right  d-flex align-items-center">
                                                      <li className="list-inline-item pr-1 pl-2 d-flex align-items-center">
                                                        <label
                                                          style={tableStyle}
                                                        >
                                                          {el.optionname ===
                                                          "Default"
                                                            ? ""
                                                            : el.optionname}
                                                        </label>
                                                      </li>
                                                      <li className="list-inline-item pl-1 d-flex align-items-center">
                                                        <label
                                                          style={tableStyle}
                                                        >
                                                          {el.optiontype ===
                                                          "TextBox" ? (
                                                            <TextBox
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          ) : el.optiontype ===
                                                            "CheckBox" ? (
                                                            <CheckBox
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          ) : (
                                                            <DateTime
                                                              key={idx}
                                                              setData={setData}
                                                              data={data}
                                                              idx={idx}
                                                              idx2={idx2}
                                                              idx3={idx3}
                                                            />
                                                          )}
                                                        </label>
                                                      </li>
                                                    </ul>
                                                  );
                                                })}
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                );
                              } else {
                                return (
                                  <div className="table-responsive">
                                    <table className="table table-striped table-secondary">
                                      <tbody>
                                        <tr>
                                          {/* <th scope="row">{idx2 + 1}</th> */}
                                          <td
                                            style={tableStyle}
                                            className="w-25"
                                          >
                                            {elm.groupname}
                                          </td>
                                          {/* <td>{elm.groupserial}</td> */}
                                          <td className="w-75">
                                            <div className="table-responsive">
                                              <table className="table table-striped table-light">
                                                <tbody>
                                                  <tr className="d-flex align-items-center">
                                                    {elm.options.length > 0 &&
                                                      elm.options.map(
                                                        (el, idx3) => {
                                                          return (
                                                            <ul className="list-inline m-0 float-right pt-3  d-flex align-items-center">
                                                              <li className="list-inline-item  pr-1 pl-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optionname ===
                                                                  "Default"
                                                                    ? ""
                                                                    : el.optionname}
                                                                </label>
                                                              </li>
                                                              <li className="list-inline-item pl-1 pr-2">
                                                                <label
                                                                  style={
                                                                    tableStyle
                                                                  }
                                                                >
                                                                  {el.optiontype ===
                                                                  "TextBox" ? (
                                                                    <TextBox
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : el.optiontype ===
                                                                    "CheckBox" ? (
                                                                    <CheckBox
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  ) : (
                                                                    <DateTime
                                                                      key={idx}
                                                                      setData={
                                                                        setData
                                                                      }
                                                                      data={
                                                                        data
                                                                      }
                                                                      idx={idx}
                                                                      idx2={
                                                                        idx2
                                                                      }
                                                                      idx3={
                                                                        idx3
                                                                      }
                                                                    />
                                                                  )}
                                                                </label>
                                                              </li>
                                                            </ul>
                                                          );
                                                        }
                                                      )}
                                                  </tr>
                                                </tbody>
                                              </table>
                                            </div>
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                );
                              }
                            })}
                        </td>

                        {/* <td>
                          <Comments
                            key={idx}
                            setData={setData}
                            data={data}
                            idx={idx}
                          />
                        </td> */}
                      </tr>
                    );
                  })}
                </tbody>
              ) : (
                // <LoaderBar />
                <h2>No Checklist Found For Sewing Line QC!</h2>
              )}
            </table>
          </div>

          <div className="col-md-12  ">
            <ul className="list-inline m-0 float-right">
              <li className="list-inline-item mr-5">
                <div className="d-flex align-items-center">
                  {/* <div className="mr-3">
                    <label className="font-weight-bold">Pass? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div>
                  <div className="mr-3">
                    <label className="font-weight-bold">Fail? </label>
                  </div>
                  <div>
                    <label className="font-weight-bold mt-1">
                      <input
                        style={{
                          height: "20px",
                          width: "20px",
                          border: "2px solid red",
                          cursor: "pointer",
                          display: "inline-block",
                        }}
                        type="radio"
                        id="isFinal"
                        name="isFinal"
                        checked={isFinal === 1 ? "checked" : ""}
                        onChange={(e) => {
                          debugger;
                          handelChangeIsFinalCheckBox(e);
                        }}
                      />
                    </label>
                  </div> */}
                  <div className="form-check pr-3  d-flex align-items-center">
                    <input
                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "green",
                      }}
                      type="radio"
                      name="flexRadioPass"
                      id="flexRadioPass"
                      onChange={(e) => {
                        handelChangeIsFinalCheckBox(e);
                      }}
                      checked={passFail === 1 ? true : false}
                    />
                    <label
                      className="form-check-label pl-3"
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioPass"
                    >
                      Pass
                    </label>
                  </div>
                  <div className="form-check d-flex align-items-center">
                    <input
                      className="form-check-input pr-3"
                      style={{
                        transform: "scale(1.5)",
                        accentColor: "red",
                      }}
                      type="radio"
                      name="flexRadioFail"
                      id="flexRadioFail"
                      onChange={(e) => {
                        handelChangeIsFinalCheckBox(e);
                      }}
                      checked={passFail === 0 ? true : false}
                    />
                    <label
                      className="form-check-label  pl-3 "
                      style={{
                        fontSize: "20px",
                      }}
                      for="flexRadioFail"
                    >
                      Fail
                    </label>
                  </div>
                </div>
              </li>
              <li className="list-inline-item ">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={(e) => {
                    postAllData();
                  }}
                  data-toggle="tooltip"
                  data-placement="Submit"
                  title="Submit"
                >
                  <i className="fa fa-save pr-2"> </i>
                  Submit
                </button>
              </li>
            </ul>
          </div>
        </>

        <br />
      </div>
    </Fragment>
  );
}

export default SewingInLineQcComments;
