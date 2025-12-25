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
import MaterialDetails from "./components/MaterialDetails";
import Documents from "./components/Documents";
import MandatoryRequirements from "./components/MandatoryRequirements";
import SizeTable from "./components/SizeTable";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function FCostingConsumptionReqEdit() {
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
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
  };
  const customDropdownStyles = {
    control: (provided) => ({
      ...provided,
      paddingTop: "0px",
      minHeight: "25px",
      maxHeight: "25px",
      fontSize: "10px",
      padding: "0px",
      lineHeight: "12px",
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: "5px",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      height: "8px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      height: "5px",
    }),
    menu: (provided) => ({
      ...provided,
      // maxHeight: "200px",
      fontSize: "12px",
      overflowY: "auto",
      zIndex: 9999,
    }),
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
  const [requisitionDate, setRequisitionDate] = useState();
  const [requisitionNo, setRequisitionNo] = useState();

  // first part

  const [colorSensitivity, setColorSensitivity] = useState(false);
  const [minimumOrderQty, setMinimumOrderQty] = useState(null);
  const [yearOption, setYearOption] = useState();
  const [deliveryDate, setDeliveryDate] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [companyOption, setCompanyOption] = useState([]);

  const [sizeGroupList, setSizeGroupList] = useState([]);
  const [selectedFabricData, setSelectedFabricData] = useState([]);
  const [selectedSizeGroup, setselectedSizeGroup] = useState({});
  const [sizeGroupAndMoqList, setSizeGroupAndMoqList] = useState([]);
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
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [sizeData, setSizeData] = useState([]);
  const [showMaterialDetail, setShowMaterialDetail] = useState(false);

  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  const [uniqueData, setUniqueData] = useState([]);
  const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState(
    []
  );

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);

  useEffect(() => {
    loadCompany();
    loadYear();
    getDate();
    GetById();
  }, []);

  const GetById = async () => {
    //debugger;
    return await instance
      .post(
        `MerchantConsumption/get_costing_consumption_req_by_masterid/${encodeURIComponent(
          Id
        )}`
      )
      .then((res) => {
        //debugger;
        setShowMaterialDetail(true);
        var result = JSON.parse(res.data.res);
        // loadRequisitionDetails()
        setData(result[0]);

        loadBuyerOptions();
        loadBrand(result[0].buyerId);
        handleChangeBuyer(
          result[0].buyerId || "0",
          result[0].brandId || "0",
          result[0].yearName || "0"
        );
        handleChangeSeason(
          result[0].buyerId,
          result[0].brandId || "0",
          result[0].yearName || "0",
          result[0].seasonId || "0"
        );
        loadGmtColor(result[0].styleId);

        setRequisitionDate(result[0].requisitiondate);
        setSelectedCompany({
          label: result[0].companyName,
          value: result[0].companyId,
        });
        setSelectedBuyer({
          label: result[0].buyerName,
          value: result[0].buyerId,
        });
        setSelectedBrand({
          label: result[0].brandName,
          value: result[0].brandId,
        });
        setRequisitionNo(result[0].requisitionno);
        setSelectedYear({
          label: result[0].YearName,
          value: result[0].YearId,
        });
        setSelectedSeason({
          label: result[0].seasonName,
          value: result[0].seasonId,
        });
        setSelectedStyle({
          label: result[0].styleName,
          value: result[0].styleId,
        });
        setColorSensitivity(result[0].ColorSensitivity == 1 ? true : false);
        setSelectedColor({
          label: result[0].ColorName,
          value: result[0].ColorId,
        });
        setMinimumOrderQty(result[0].MinimumOrderQty);
        setDeliveryDate(result[0].deliveryDate);
        var slist = JSON.stringify(result[0].sizeDetails);

        setSizeData(result[0].sizeDetails);
        setSizeGroupAndMoqList(result[0].sizeGroupAndMoqList);
        setMandatoryRequirementsData(result[0].mandatoryRequirements);
        setPictures(result[0].documentDetails);

        var detailsData = result[0].fabricDetails;
        const unique = detailsData.filter(
          (elem, index) =>
            detailsData.findIndex((obj) => obj.itemname == elem.itemname) ==
            index
        );
        var sortData = unique.sort((a, b) => a.itemid - b.itemid);
        setUniqueData([...sortData]);
        setFabricData(result[0].fabricDetails);

        //console.log(result[0].fabricDetails);

        // loadItem(result[0].StyleId);
        // setMandatoryRequirementsData(result[0].mandatoryRequirements);
        // result[0].mandatoryRequirements.forEach((em)=>{
        //   if(em.commoninfoid == 4  && em.active==1){
        //     setOneCheck(()=>1);
        //   }
        // })

        // if(result[0].mandatoryRequirements.length>0){
        //   const unique = [...new Map(result[0].mandatoryRequirements.map(item =>
        //     [item['commoninfoid'], item])).values()];
        //     setUniqueRequirementsData(unique);
        // }

        // setPictures(result[0].documentDetails);
        // if (result[0].imageurl) {
        //   var stImage = [];
        //   stImage.push({
        //     imageurl: result[0].imageurl,
        //     url: result[0].imageurl,
        //   });
        //   setStyleImage([...stImage]);
        // }

        // setSelectedSample({
        //   label: result[0].SampleType,
        //   value: result[0].SampleTypId,
        // });
        // setSelectedCompany({
        //   label: result[0].ShortName,
        //   value: result[0].CompanyId,
        // });
        // setSelectedBuyer({ label: result[0].buyer, value: result[0].buyerid });
        // setSelectedBrand({ label: result[0].brand, value: result[0].BrandId });
        // setSelectedYear({ label: result[0].Year, value: result[0].Year });
        // setSelectedSeason({
        //   label: result[0].season,
        //   value: result[0].SeasonId,
        // });
        // setSelectedStyle({ label: result[0].Style, value: result[0].StyleId });
        // setSelectedStyleType({ label: result[0].StyleStatus, value: 0 });
        // setSelectedSampleStatus({ label: result[0].SampleOption, value: 0 });
        // handleChangeBuyer(result[0].buyerid);
        // handleChangeSeason(
        //   result[0].buyerid,
        //   result[0].SeasonId,
        //   "0",
        //   result[0].BrandId
        // );

        if (result[0].imageurl != "" || result[0].imageurl != null) {
          debugger;

          let imgform = new FormData();
          imgform.append("id", parseInt(Id));
          imgform.append("imageurl", result[0].imageurl);
          imgform.append("userid", globalValue.userid);
          imgform.append("adloginid", globalValue.adloginid);
          instance
            .post(
              `MerchantConsumption/DownloadCostingConsumptionDocumentsFromFtpServer/${encodeURIComponent(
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
                `MerchantConsumption/DownloadCostingConsumptionDocumentsFromFtpServer/${encodeURIComponent(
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

  const getDate = () => {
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
    // setRequisitionDate(reqDate);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      let result = res.data.res;
      result.unshift({ label: "SOSL", value: 0 });
      setCompanyOption(res.data.res);
      loadBuyerOptions();
    });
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
  };

  const loadBuyerOptions = () => {
    instance
      .post("MerchantConsumption/get_style_buyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(
        `MerchantConsumption/get_style_brand_by_buyer/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, brand, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(
        `MerchantConsumption/get_style_season_by_buyer_brand_year/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brand)}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (buyer, brand, year, season) => {
    setStyleOption([]);

    instance
      .post(
        `MerchantConsumption/get_style_by_buyer_brand_year_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brand)}/${encodeURIComponent(
          year
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadGmtColor = async (styleid) => {
    await instance
      .post(
        `sample/get_all_materialCollectionColor_byStyle/${encodeURIComponent(
          styleid
        )}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const loadSizeListByStyle = async (styleid) => {
    if (minimumOrderQty > 0) {
      try {
        await instance
          .post(
            `MerchantConsumption/get_sizelist_by_style/${encodeURIComponent(
              styleid
            )}`
          )
          .then((res) => {
            let result = JSON.parse(res.data.res);

            setSizeData(result);
          });
      } catch (error) {
        console.log(error);
        toast.error("Server Error...!");
      }
    } else {
      toast.error("Please enter minimum order qty...");
    }
  };

  const loadCostingConsumptionReqNo = (company, buyer) => {
    if (company && buyer) {
      instance
        .post(
          `MerchantConsumption/get_costingConsumptionReqNo/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}`
        )
        .then((res) => {
          setRequisitionNo(res.data.res[0].label);
        });
    } else {
      toast.error("Please Select a Company");
    }
  };

  const loadMandatoryListByStyle = async (styleid) => {
    if (minimumOrderQty) {
      try {
        await instance
          .post(
            `MerchantConsumption/get_mandatory_requirements/${encodeURIComponent(
              styleid
            )}`
          )
          .then((res) => {
            let result = JSON.parse(res.data.res);

            setMandatoryRequirementsData(result);
          });
      } catch (error) {
        console.log(error);
        toast.error("Server Error...!");
      }
    } else {
      toast.error("Please enter minimum order qty...");
    }
  };
  const resetForm = () => {
    getDate();
    setShowMaterialDetail(false);
    setBuyerOption([]);
    setBrandOption([]);
    setSeasonOption([]);
    setStyleOption([]);
    setColorOption([]);

    setSizeData([]);

    setSelectedCompany({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedBrand({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedColor({ label: "", value: "" });
    reset();
    // resetChildState();
  };

  const postAllData = async () => {

   

    if (selectedFabricData.length > 0) {
      if (
        requisitionDate &&
        selectedCompany.label &&
        selectedBuyer.value &&
        selectedSeason.value &&
        selectedStyle.value &&
        requisitionNo
      ) {
        var masterData = {};
        masterData.id = parseInt(Id);
        masterData.requisitiondate = requisitionDate;
        masterData.requisitionno = requisitionNo;
        masterData.companyid = parseInt(selectedCompany.value);
        masterData.buyerid = parseInt(selectedBuyer.value);
        masterData.brandid = parseInt(selectedBrand.value);
        masterData.year = parseInt(selectedYear.value);
        masterData.seasonid = parseInt(selectedSeason.value);
        masterData.styleid = parseInt(selectedStyle.value);
        masterData.colorsensitivity = colorSensitivity === true ? 1 : 0;
        masterData.colorid = parseInt(selectedColor.value) || 0;
        masterData.minimumorderqty = minimumOrderQty || 0;
        masterData.active = 1;

        masterData.sizegroupandmoq = sizeGroupAndMoqList;
        masterData.sizeratio = sizeData;
        masterData.fabricdata = selectedFabricData;
        // masterData.documentDetails = pictures;
        masterData.mandatorydata = mandatoryRequirementsData;
      }
      debugger;
      const master = { ...masterData, ...globalValue };

      console.log(master);
      debugger;
      await instance
        .post(
          "MerchantConsumption/AddUpdateCostingConsumptionRequisition",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          pictures.forEach((element) => {
            let form = new FormData();
            form.append("id", element.id || 0);
            form.append("requisitionid", parseInt(Id));
            form.append("File", element.data);
            form.append("documentUrl", element.url);
            form.append("documenttypeid", parseInt(element.documenttypeid));
            form.append("documentname", element.documentname);
            form.append("remarks", element.remarks ? element.remarks : "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post(
                "MerchantConsumption/CreateUpdateCostingConsumptionImageFtpServer",
                form
              )
              .then((response) => {
                resetForm();
                console.log(response);
              });
          });

          var delayInMilliseconds = 1000; //1 second
          toast.success("Successfully Saved");
          setTimeout(function () {
            GetById();
             backToList();
             resetForm();
          }, delayInMilliseconds);
        });
    } else {
      toast.error("Select Material Details first");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Size Group",
      field: "label",
    },
    {
      title: "MOQ",
      field: "moq",
    },
  ];

  return (
    <>
      <ToastLoad />

      <ToastLoad />
      <div className="card  p-0 m-0">
        <div
          className="card-body pb-0 mb-0"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row p-0 m-0">
            <div className="form-group col-md-2  p-0 m-0">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label required">Date:</label>
                </div>
                <div className="col-md-6">
                  <input
                    // type="datetime-local"
                    type="text"
                    style={inputStyle}
                    name="requisitionDate"
                    defaultValue={requisitionDate}
                    onChange={(e) => {
                      setRequisitionDate(e.target.value);
                    }}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2  p-0 m-0">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label required">
                    Assign Company
                  </label>
                </div>
                <div className="col-md-6">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={customDropdownStyles}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);

                          setBuyerOption([]);
                          setSelectedBuyer({ label: "", value: "" });
                          setRequisitionNo("");

                          setBrandOption([]);
                          setSelectedBrand({ label: "", value: "" });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });

                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });

                          loadBuyerOptions();
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        isDisabled
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="companyid"
                    control={control}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2  p-0 m-0">
              <div className="row p-0">
                <div className="col-md-6 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-6 pb-0">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        isDisabled
                        styles={customDropdownStyles}
                        options={buyerOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });

                          setBrandOption([]);
                          setSelectedBrand({ label: "", value: "" });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });

                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: "" });

                          setColorOption([]);
                          setSelectedColor({ label: "", value: "" });

                          handleChangeBuyer(e.value, 0, selectedYear.label);
                          loadBrand(e.value);

                          loadCostingConsumptionReqNo(
                            selectedCompany.value,
                            e.value
                          );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2  p-0 m-0">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label">Req. No:</label>
                </div>
                <div className="col-md-6">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="requisitionNo"
                    value={requisitionNo || ""}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2  p-0 m-0">
              <div className="row p-0">
                <div className="col-md-6 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-6 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        isDisabled
                        styles={customDropdownStyles}
                        options={brandOption}
                        onChange={(e) => {
                          setSelectedBrand({ label: e.label, value: e.value });
                          handleChangeBuyer(
                            selectedBuyer.value,
                            e.value,
                            selectedYear.label
                          );
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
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

            <div className="form-group col-md-2  p-0 m-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6  control-label">Year:</label>
                  <div className="col-md-6 ">
                    <Controller
                      control={control}
                      name="yearid"
                      render={() => (
                        <Select
                          isDisabled
                          styles={customDropdownStyles}
                          options={yearOption}
                          onChange={(e) => {
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2  p-0 m-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6  control-label required">
                    Season:
                  </label>
                  <div className="col-md-6 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          isDisabled
                          styles={customDropdownStyles}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              selectedYear.label ? selectedYear.label : "0",
                              e.value
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2  p-0 m-0">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-6  control-label required">
                    Style/CC/Article :
                  </label>

                  <div className="col-md-6 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          isDisabled
                          styles={customDropdownStyles}
                          options={styleOption}
                          onChange={(e) => {
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                            setSizeData([]);
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setShowMaterialDetail(false);
                            loadGmtColor(e.value);
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-2  p-0 m-0">
              <div className="row">
                <div className="col-md-6 text-right">
                  <input
                    type="checkbox"
                    id="colorSensitivity"
                    name="colorSensitivity"
                    value="colorSensitivity"
                    checked={colorSensitivity}
                    onChange={(e) => {
                      debugger;
                      e.target.checked === true
                        ? setColorSensitivity(true)
                        : setColorSensitivity(false);
                    }}
                  />

                  <br></br>
                </div>
                <div className="col-md-6">
                  <label for="colorSensitivity"> Color Sensitivity</label>
                </div>
              </div>
            </div> */}
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label required">Gmt Color:</label>
                </div>

                <div className="col-md-6 ">
                  <Controller
                    control={control}
                    name="seasonid"
                    render={() => (
                      <Select
                        isDisabled
                        styles={customDropdownStyles}
                        options={colorOption}
                        onChange={(e) => {
                          setSelectedColor({
                            label: e.label,
                            value: e.value,
                          });
                          setShowMaterialDetail(false);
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

            <div className="form-group col-md-2  p-0 m-0">
              <div className="row">
                <div className="col-md-6 text-right">
                  <label className="control-label required">
                    Delivery Date:
                  </label>
                </div>
                <div className="col-md-6">
                  <input
                    type="date"
                    style={inputStyle}
                    name="deliverydate"
                    id="deliverydate"
                    defaultValue={deliveryDate}
                    disabled
                    ref={register}
                  />
                </div>
              </div>
            </div>

            {/* <div className="form-group col-md-2  p-0 m-0">
              <div className="row m-0 p-0">
                <div className="col-md-6 text-right  bg-warning ">
                  <label
                    className="control-label required "
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Minimum Order Qty"
                  >
                    MOQ:
                  </label>
                </div>
                <div className="col-md-6 bg-warning">
                  <input
                    className="border border-danger"
                    autoComplete="off"
                    type="number"
                    style={inputStyle}
                    styles={{ fontWeight: "bold" }}
                    name="minimumOrderQty"
                    // value={minimumOrderQty}
                    defaultValue={minimumOrderQty}
                    onChange={(e) => {
                      // setShowMaterialDetail(false);
                      setMinimumOrderQty(e.target.value);
                      // setSizeData([]);
                      setSizeData((sizeData) => [...sizeData]);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}

              <div className="form-group col-md-4 pl-2 m-0">
              <div className="pull-left">
               
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right p-1 m-1"
                  // style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>

               
              </div>
            </div>
        

            <div className="form-group col-md-4 p-0 m-0 bg-warning">

              {sizeGroupAndMoqList.length > 0 && (
                <MaterialTable
                  columns={columns}
                  title="Size Group and MOQ"
                  icons={tableIcons}
                  data={sizeGroupAndMoqList}
                  //style={{ width: "600px" }}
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
                      width: 200,

                      fontSize: "11px",
                      textAlign: "center",
                      textTransform: "uppercase",
                      padding: "5px",
                    },
                    cellStyle: {
                      position: "sticky",
                      color: "#000000",
                      height: 25,
                      fontSize: "12px",
                      textAlign: "center",
                      fontWeight: "boalder",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                  // editable={{
                  //   onRowDelete: (deleteData) =>
                  //     new Promise((resolve, reject) => {
                  //       setTimeout(() => {
                  //         //handleRowDelete(deleteData, resolve);
                  //         resolve();
                  //       }, 700);
                  //     }),
                  // }}
                />
              )}
            </div>

           
          </div>
        </div>
      </div>
      {sizeData.length > 0 && (
        <SizeTable
          setSizeData={setSizeData}
          sizeData={sizeData}
          sizeGroupAndMoqList={sizeGroupAndMoqList}
          key={0}
          isDisabled={true}
        />
      )}
      <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
          aria-label="full width tabs example"
          style={{ height: "10px" }}
        >
          <Tab
            style={{
              backgroundColor: "#e6f2ff",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Material Details"
            {...a11yProps(0)}
          />

          <Tab
            style={{
              backgroundColor: "#ffbb99",
              fontWeight: "bolder",
              fontSize: "16px",
            }}
            label="Documents"
            {...a11yProps(1)}
          />
          <Tab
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

      <TabPanel value={value} index={0} dir={theme.direction}>
        {showMaterialDetail && (
          <MaterialDetails
            key={0}
            setFabricData={setFabricData}
            fabricData={fabricData}
            uniqueData={uniqueData}
            setSelectedFabricData={setSelectedFabricData}
            isDisabled={false}
          />
        )}
      </TabPanel>
      <TabPanel value={value} index={1} dir={theme.direction}>
        <Documents
          key={1}
          setPictures={setPictures}
          pictures={pictures}
          setPicturesShow={setPicturesShow}
          picturesShow={picturesShow}
          isDisabled={false}
        />
      </TabPanel>
      <TabPanel value={value} index={2} dir={theme.direction}>
        <MandatoryRequirements
          key={2}
          minimumOrderQty={minimumOrderQty}
          setMandatoryRequirementsData={setMandatoryRequirementsData}
          mandatoryRequirementsData={mandatoryRequirementsData}
          isDisabled={false}
        />
      </TabPanel>
      <div className="form-row p-0 m-0">
        <div className="form-group col-md-12 p-0 m-0">
          <div className="pull-right">
            <button
              style={{ height: "30px", paddingTop: "5px" }}
              styles={{ fontSize: "10px" }}
              className="btn btn-primary p-1 m-1"
              // disabled={isSubmitDisabled}
              onClick={() => {
                postAllData();
              }}
            >
              {" "}
              <i className="fa fa-save"></i> Submit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default FCostingConsumptionReqEdit;
