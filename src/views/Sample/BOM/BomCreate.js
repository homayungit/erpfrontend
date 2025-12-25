import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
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

// require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleMaterialsRequisitionCreate() {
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
    history.goBack();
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

  var initialValue = {
    requisitionDate: "",
    buyerDate: "",
    requisitionNo: "",
    smv: "",
    model: "",
    remarks: "",
    narration: "",
    qty: 0,
    article: "",
    stage: "",
    trimcarddate: "",
    materialdate: "",
  };

  // first part
  const [initialData, setInitialData] = useState(initialValue);
  const [sizeDetailsData, setSizeDetailsData] = useState([]);
  const [printDetailsData, setPrintDetailsData] = useState([]);
  const [washDetailsData, setWashDetailsData] = useState([]);
  const [embroideryDetailsData, setEmbroideryDetailsData] = useState([]);
  const [documentDetailsData, setDocumentDetailsData] = useState([]);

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

  const [itemSizeName, setItemSizeName] = useState(null);
  const [calculationParameter, setCalculationParameter] = useState(null);
  const [meter, setMeter] = useState(1);
  const [colorModal, setColorModal] = useState(false);

  const [data, setData] = useState([]);

  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
    // loadItemSize();
    loadSampleType();
    loadYear();
    loadSize();
    loadItem();
    loadGmtColor("0");
  }, []);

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

  const loadItem = () => {
    return instance
      .post(`sample/get_allItems`)
      .then((res) => setItemOption(res.data.res));
  };

  const addSizeList = () => {
    if (selectedSizeDate.label && qty > 0) {
      setSizeDetailsData([
        ...sizeDetailsData,
        {
          id: 0,
          color: selectedColor.label,
          colorid: selectedColor.value,
          size: selectedSizeDate.label,
          sizeid: selectedSizeDate.value,
          remarks: sizeRemarks,
          qty: qty,
        },
      ]);
      setSelectedSizeDate({ label: "", value: 0 });
      setSizeRemarks("");
      setQty(0);
    } else {
      toast.error("Please select a size and qty");
    }
  };

  const addPrintList = () => {
    if (printDetails) {
      setPrintDetailsData([
        ...printDetailsData,
        {
          id: 0,
          printDetails: printDetails,
        },
      ]);
      setPrintDetails("");
    } else {
      toast.error("Please provide print details");
    }
  };

  const addWashList = () => {
    if (washDetails) {
      setWashDetailsData([
        ...washDetailsData,
        {
          id: 0,
          washDetails: washDetails,
        },
      ]);
      setWashDetails("");
    } else {
      toast.error("Please provide wash details");
    }
  };

  const addEmbroideryList = () => {
    if (embroideryDetails) {
      setEmbroideryDetailsData([
        ...embroideryDetailsData,
        {
          id: 0,
          embroideryDetails: embroideryDetails,
        },
      ]);
      setEmbroideryDetails("");
    } else {
      toast.error("Please provide Embroidery details");
    }
  };

  const loadSize = (search) => {
    return instance
      .post(`sample/get_year/${search}`)
      .then((res) => setSizeData(res.data.res));
  };

  function deleteFile(e) {
    debugger;
    const s = pictures.filter((item, index) => index !== e);
    setPictures(s);

    console.log(s);
  }

  function deleteStyleImg(e) {
    debugger;
    const s = styleImage.filter((item, index) => index !== e);
    setStyleImage(s);
  }

  const handleChangeUpload = (e) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };

  const uploadStyleImage = (e) => {
    const stImage = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      stImage.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });
    setStyleImage([...stImage]);
  };

  const onInputChange = (e) => {
    debugger;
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
    debugger;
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
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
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
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);

    setStyleOption([]);
    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const handleChangeSeason = (season, orderType, brand) => {
    debugger;

    setStyleOption([]);

    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");

    var buyer = selectedBuyer.value;
    var season = season;

    instance
      .post(
        `RequirementSheet/Get_style_for_requirement/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(orderType)}/${
                encodeURIComponent(brand)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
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

  var sizeColumns = [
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

  var printColumns = [
    {
      title: "Print Details",
      field: "printDetails",
    },
  ];

  var washColumns = [
    {
      title: "Wash Details",
      field: "washDetails",
    },
  ];

  var embroideryColumns = [
    {
      title: "Embroidery Details",
      field: "embroideryDetails",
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
    var sty = selectedStyle.value ? selectedStyle.value : initialData.article;
    if (
      initialData.requisitionDate &&
      selectedSample.value &&
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      initialData.smv &&
      selectedItem.value &&
      initialData.model &&
      initialData.buyerDate &&
      selectedStyleType.label &&
      sty
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.requisitiondate = initialData.requisitionDate;
      masterData.sampletypid = selectedSample.value;
      masterData.requisitionno = initialData.requisitionNo;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.brandid = selectedBrand.value;
      masterData.year = selectedYear.label;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.article = initialData.article;
      masterData.assumedsmv = initialData.smv;
      masterData.itemid = selectedItem.value;
      masterData.colorid = selectedColor.value;
      masterData.model = initialData.model;
      masterData.stylestatus = selectedStyleType.label;
      masterData.buyertentativedate = initialData.buyerDate;
      masterData.stage = initialData.stage;
      masterData.trimcarddate = initialData.trimcarddate;
      masterData.materialdate = initialData.materialdate;
      masterData.imageurl = "";
      masterData.remarks = initialData.remarks;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.documentDetails = image;
      masterData.embroideryDetails = embroideryDetailsData;
      masterData.printdetails = printDetailsData;
      masterData.sizeDetails = sizeDetailsData;
      masterData.washdetails = washDetailsData;

      const master = { ...masterData, ...globalValue };

      console.log(data);
      debugger;
      instance
        .post("sample/AddUpdateSampleRequisition", JSON.stringify(master))
        .then((res) => {
          // if (res.data == "Duplicate found") {
          //   toast.warning(res.data);
          // } else {

          styleImage.forEach((elecment) => {
            // if((elecment.id == undefined?0:elecment.id)==0){
            debugger;
            let imgform = new FormData();
            imgform.append("id", 0);
            imgform.append("File", elecment.data);
            imgform.append("imageurl", elecment.url);
            imgform.append("userid", globalValue.userid);
            imgform.append("adloginid", globalValue.adloginid);

            instance
              .post("sample/CreateUpdateStyleSampleImageFtpServer", imgform)
              .then((response) => {});
            // }
          });

          debugger;
          pictures.forEach((elecment) => {
            let form = new FormData();
            form.append("id", 0);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("remarks", elecment.remarks);
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post("sample/CreateUpdateSampleImageFtpServer", form)
              .then((response) => {
                resetForm();
                console.log(response);
              });
          });

          var delayInMilliseconds = 1000; //1 second
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            resetForm();
          }, delayInMilliseconds);

          // setData([]);
          // resetForm();
          // }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
    }
  };

  const handleRowDelete = (deletedData, resolve, status) => {
    if (status == "size") {
      const dataDelete = [...sizeDetailsData];
      const index = deletedData.tableData.id;

      dataDelete.splice(index, 1);

      setSizeDetailsData([...dataDelete]);
      resolve();
    } else if (status == "print") {
      const printDelete = [...printDetailsData];
      const index = deletedData.tableData.id;
      printDelete.splice(index, 1);
      setPrintDetailsData([...printDelete]);
      resolve();
    } else if (status == "wash") {
      const washDelete = [...washDetailsData];
      const index = deletedData.tableData.id;
      washDelete.splice(index, 1);
      setWashDetailsData([...washDelete]);
      resolve();
    } else if (status == "embroidery") {
      const embroideryDelete = [...embroideryDetailsData];
      const index = deletedData.tableData.id;
      embroideryDelete.splice(index, 1);
      setEmbroideryDetailsData([...embroideryDelete]);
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
                    type="datetime-local"
                    style={inputStyle}
                    name="requisitionDate"
                    value={initialData.requisitionDate}
                    onChange={onInputChange}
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
                    value={initialData.requisitionNo}
                    // defaultValue={initialData.requisitionNo}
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
                        isDisabled={data.length > 0 && true}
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
                        isDisabled={data.length > 0 && true}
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
                            // loadOrderType(selectedBuyer.value, e.value)
                            handleChangeSeason(
                              e.value,
                              "0",
                              selectedBrand.value
                            );
                            loadSize(e.value);

                            setSelectedStyle([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="form-horizontal">
                <div
                  className="row form-group"
                  style={{
                    backgroundColor: "#e6ccb3",
                    height: "50px",
                    paddingTop: "5px",
                  }}
                >
                  <label className="col-md-2  control-label">Style :</label>

                  <div className="col-md-4 ">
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
                        />
                      )}
                      ref={register}
                    />
                  </div>

                  <div className="col-md-1 text-right">
                    <label
                      className="control-label"
                      style={{ fontWeight: "bolder", fontSize: "20px" }}
                    >
                      OR
                    </label>
                  </div>

                  <div className="col-md-1 text-right">
                    <label className="control-label">Article No:</label>
                  </div>
                  <div className="col-md-4">
                    <input
                      type="text"
                      style={inputStyle}
                      name="article"
                      value={initialData.article}
                      onChange={onInputChange}
                      // ref={register({ required: true })}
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">SMV:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="smv"
                    value={initialData.smv}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Item Name:</label>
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
                          setSelectedItem({
                            label: e.label,
                            value: e.value,
                          });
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Model:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="model"
                    value={initialData.model}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Style Type:</label>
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
                    name="buyerDate"
                    value={initialData.buyerDate}
                    onChange={onInputChange}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Stage:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="stage"
                    value={initialData.stage}
                    onChange={onInputChange}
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
                    value={initialData.trimcarddate}
                    onChange={onInputChange}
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
                    value={initialData.materialdate}
                    onChange={onInputChange}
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
                    name="remarks"
                    value={initialData.remarks}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  onClick={postSaveFn}
                  // disabled={mainData.length == 0}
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

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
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
                backgroundColor: "#b3ffec",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Print Details"
              {...a11yProps(1)}
            />
            <Tab
              style={{
                backgroundColor: "#adebad",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Wash Details"
              {...a11yProps(2)}
            />
            <Tab
              style={{
                backgroundColor: "#ffe699",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Embroidery Details"
              {...a11yProps(3)}
            />
            <Tab
              style={{
                backgroundColor: "#ffbb99",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Document Status"
              {...a11yProps(4)}
            />
          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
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
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">GMT Size:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={sizeData ? sizeData : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadSize(val);
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            // refreshVreviousData(),
                            setSelectedSizeDate({
                              label: val.label,
                              value: val.value,
                            })
                            // setData([])
                          )
                        }
                        value={{
                          label: selectedSizeDate.label,
                          value: selectedSizeDate.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Qty:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="number"
                    style={inputStyle}
                    name="qty"
                    value={qty}
                    defaultValue={qty}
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

            <div className="form-group col-md-1">
              <button
                className="btn btn-primary"
                onClick={addSizeList}
                style={{ height: "30px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Item
              </button>
            </div>
          </div>
          <div className="form-row pt-1">
            <div className="form-group col-md-12">
              {sizeDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={sizeColumns}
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
            </div>
          </div>
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Print Details:
                  </label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="printDetails"
                    value={printDetails}
                    onChange={(e) => {
                      setPrintDetails(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <button
                className="btn btn-primary"
                onClick={addPrintList}
                style={{ height: "30px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Item
              </button>
            </div>

            <div className="form-group col-md-6">
              {printDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={printColumns}
                        data={printDetailsData}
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
                                handleRowDelete(deleteData, resolve, "print");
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
            </div>
          </div>
        </TabPanel>

        <TabPanel value={value} index={2} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-4">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Wash Details:
                  </label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="10"
                    cols="50"
                    type="text"
                    style={inputStyle}
                    name="washDetails"
                    value={washDetails}
                    onChange={(e) => {
                      setWashDetails(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <button
                className="btn btn-primary"
                onClick={addWashList}
                style={{ height: "30px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Item
              </button>
            </div>

            <div className="form-group col-md-6">
              {washDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={washColumns}
                        data={washDetailsData}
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
                                handleRowDelete(deleteData, resolve, "wash");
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
            </div>
          </div>
        </TabPanel>
        <TabPanel value={value} index={3} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-4">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Embroidery Details:
                  </label>
                </div>
                <div className="col-md-8">
                  <textarea
                    rows="4"
                    type="text"
                    style={inputStyle}
                    name="embroideryDetails"
                    value={embroideryDetails}
                    onChange={(e) => {
                      setEmbroideryDetails(e.target.value);
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <button
                className="btn btn-primary"
                onClick={addEmbroideryList}
                style={{ height: "30px", paddingTop: "5px" }}
              >
                {" "}
                <i className="fa fa-plus-circle"></i> Add Item
              </button>
            </div>

            <div className="form-group col-md-6">
              {embroideryDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        columns={embroideryColumns}
                        data={embroideryDetailsData}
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
                                handleRowDelete(
                                  deleteData,
                                  resolve,
                                  "embroidery"
                                );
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
            </div>
          </div>
        </TabPanel>
        <TabPanel value={value} index={4} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-6">
              <label htmlFor="styleImg-button">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Style Image</h5>
                </>
              </label>
              <input
                type="file"
                accept="image/png, image/gif, image/jpeg"
                id="styleImg-button"
                style={{ display: "none" }}
                onChange={uploadStyleImage}
              />

              {styleImage.length > 0
                ? styleImage.map((imgurl, index) => (
                    <div>
                      <div style={{ marginRight: "5PX", marginBottom: "10px" }}>
                        <button
                          className="btn btn-danger p-3"
                          type="button"
                          onClick={() => deleteStyleImg(index)}
                        >
                          delete
                        </button>

                        <img
                          src={imgurl.url}
                          alt={imgurl.data.name}
                          width="300"
                          height="300"
                          style={{ border: "2px solid black" }}
                        />
                      </div>
                    </div>
                  ))
                : ""}

              <br />
            </div>
            <div className="form-group col-md-6">
              {/* className="pull-right" */}
              <label htmlFor="upload-button">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Other File/Photo</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                id="upload-button"
                style={{ display: "none" }}
                onChange={handleChangeUpload}
              />

              {pictures.length > 0
                ? pictures.map((imgurl, index) => (
                    <div className="form-row pt-1">
                      {/* style={{marginRight:"5PX", marginBottom:"10px", }} */}
                      <div className="form-group col-md-2">
                        <button
                          className="btn btn-danger p-3"
                          type="button"
                          onClick={() => deleteFile(index)}
                        >
                          delete
                        </button>
                      </div>
                      <div className="form-group col-md-6">
                        <img
                          src={imgurl.url}
                          alt={imgurl.data.name}
                          width="300"
                          height="300"
                          style={{ border: "2px solid black" }}
                        />
                      </div>

                      <div className="form-group col-md-4">
                        <textarea
                          rows="4"
                          type="text"
                          style={inputStyle}
                          placeholder="Comments"
                          name="remarks"
                          value={imgurl.remarks}
                          onChange={(e) => {
                            imgurl.remarks = e.target.value;
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  ))
                : ""}

              <br />
            </div>
          </div>
        </TabPanel>
      </div>
    </>
  );
}
export default SampleMaterialsRequisitionCreate;
