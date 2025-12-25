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

function SampleFinalDeliveryReqView() {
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
  const [fromdate, setFromDate] = useState(null);
  const [sizeBlinkCount, setSizeBlinkCount] = useState(0);
  const [techPackBlinkCount, setTechPackBlinkCount] = useState(0);
  const [bomBlinkCount, setBomBlinkCount] = useState(0);
  const [measurementBlinkCount, setMeasurementBlinkCount] = useState(0);
  const [patternBlinkCount, setPatternBlinkCount] = useState(0);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    GetByID();
    getDate();
  }, []);

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
  };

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
      });
  };

  const loadRequisitionDetails = () => {
    return instance
      .post(
        `sample/get_final_smp_delivery_req_dtl_styleid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setStyleTypeDetailData(result);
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
          setGmtSubTypeOption(res.data.res);
        } else {
          toast.error("No Record Found");
        }
      });
  };

  const loadItem = (styleid) => {
    return instance
      .post(`sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => {
        if (res.data.res.length > 0) {
          //console.log(res.data.res);
          setItemOption(res.data.res);
          loadGmtType(styleid, res.data.res[0].value);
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
      title: "Req Qty",
      field: "ReqQty",
      //width: 150,
    },
    // {
    //   title: "prod qty",
    //   field: "qty",
    //   //width: 150,
    // },
    {
      title: "Pre Del Qty",
      field: "PreviousDeliveryQty",
      //width: 150,
    },
    {
      title: "Avail Del Qty",
      field: "AvailableQty",
      //width: 150,
    },
    {
      title: "Delivery Req Qty",
      field: "DeliveryQty",
      render: (props, olddata) => {
        return (
          <div>
            <input
              type="number"
              style={inputStyleTabColumn}
              defaultValue={props.DeliveryQty ? props.DeliveryQty : ""}
              onChange={(e) => {
                if (parseInt(e.target.value) > parseInt(props.AvailableQty)) {
                  e.target.value = "";

                  toast.error(
                    "Delivery quantity cannot be more than total quantity"
                  );
                } else {
                  props.DeliveryQty = e.target.value;
                }

                setStyleTypeDetailData((styleTypeDetailData) => [
                  ...styleTypeDetailData,
                ]);
              }}
            />
          </div>
        );
      },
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
                className={`form-row pull-left ${props.isartwork == 1 &&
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
                className={`form-row pull-left ${props.isdensity == 1 &&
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
                className={`form-row pull-left ${props.iswashrecipe == 1 &&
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
                className={`form-row pull-left ${props.isdatasheet == 1 &&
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

  const postAllData = () => {
    //debugger;
    var DetailArray = [];

    styleTypeDetailData?.forEach((e) => {
      e.sizeDetailsData.map((sdata) => {
        if (parseInt(sdata.DeliveryQty) > 0) {
          DetailArray.push({
            id: sdata.finalDeliveryid,
            deliveryreqno: 0,
            deliveryreqdate: fromdate,
            requisitionid: sdata.requisitionid,
            reqsizedtlid: sdata.id,
            styletypeid: e.styletypeid,
            gmttypeid: e.gmttypeid,
            gmtsubtypeid: e.gmtsubtypeid,
            model: sdata.model,
            colorid: sdata.colorid,
            sizeid: sdata.sizeid,
            deliveryqty: parseInt(sdata.DeliveryQty),
            remarks: null,
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    });

    if (DetailArray.length > 0) {
      instance
        .post(
          "sample/CreateUpdatePaFinalProduction",
          JSON.stringify(DetailArray)
        )
        .then((res) => {
          var result = res.data.res;
          if (result === "Saved" || result === "Updated") {
            toast.success(`Successfully Saved`);
            //loadRequisitionDetails();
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
        <div className="form-row">
          <div className="form-group col-md-12">
            <div className="form-row justify-content-end">
              <div className="form-group col-md-3  rounded  bg-warning">
                <div className="row pt-1">
                  <div className="col-lg-4 text-right pt-3">
                    <label className="control-label">Approval Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      disabled={true}
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2 justify-content-end">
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
      </div>
    </>
  );
}
export default SampleFinalDeliveryReqView;
