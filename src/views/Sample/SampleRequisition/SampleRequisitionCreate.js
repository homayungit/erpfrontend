import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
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
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
require("./styles.css");

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleRequisitionCreate() {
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
  const [currentDate, setCurrentDate] = useState(null);
  const [requisitionDate, setRequisitionDate] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });

  var initialValue = {
    // requisitionDate: "",
    r3code: "",
    buyerDate: "",
    requisitionNo: "",
    smv: "",
    model: "",
    remarks: "",
    // gatepass: "",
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
  const [styleTypeDetailData, setStyleTypeDetailData] = useState([]);

  const [commentsDate, setCommentsDate] = useState(null);
  const [buyerComments, setBuyerComments] = useState(null);
  const [emailLink, setEmailLink] = useState(null);

  const [printDetailsData, setPrintDetailsData] = useState([]);
  const [washDetailsData, setWashDetailsData] = useState([]);
  const [embroideryDetailsData, setEmbroideryDetailsData] = useState([]);
  const [documentDetailsData, setDocumentDetailsData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [qty, setQty] = useState(null);
  const [sizeRemarks, setSizeRemarks] = useState("");
  const [inseam, setInseam] = useState("");
  const [outseam, setOutseam] = useState("");
  const [printDetails, setPrintDetails] = useState("");
  const [washDetails, setWashDetails] = useState("");
  const [embroideryDetails, setEmbroideryDetails] = useState("");

  const [sampleOption, setSampleOption] = useState();
  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [selectedRoot, setSelectedRoot] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState({ label: "", value: 0 });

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

  const [gmtTypeOption, setGmtTypeOption] = useState([]);
  const [selectedGmtType, setSelectedGmtType] = useState({
    label: "",
    value: 0,
  });

  const [gmtSubTypeOption, setGmtSubTypeOption] = useState([]);
  const [selectedGmtSubType, setSelectedGmtSubType] = useState({
    label: "",
    value: 0,
  });
  const [additionalInformationOption, setAdditionalInformationOption] =
    useState([]);

  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);
  const [buyerFile, setBuyerFile] = useState([]);

  const [techPack, setTechPack] = useState([]);
  const [styleImage, setStyleImage] = useState([]);

  const [bulkModel, setBulkModel] = useState("0");
  const [model, setModel] = useState();
  const [factorySmv, setFactorySmv] = useState();

  const [styleTypeOption, setStyleType] = useState([
    { label: "New Style", value: 1 },
    { label: "Repeat Style", value: 2 },
  ]);
  const [selectedStyleType, setSelectedStyleType] = useState({
    label: "",
    value: 0,
  });

  const [sampleStatusOption, setSampleStatusOption] = useState([
    { label: "With Sample", value: 1 },
    { label: "Without Sample", value: 2 },
  ]);
  const [selectedSampleStatus, setSelectedSampleStatus] = useState({
    label: "With Sample",
    value: 1,
  });

  const [markerOption, setMarkerOption] = useState();
  const [selectedMarker, setSelectedMarker] = useState({ label: "", value: 0 });

  const [uniqueRequirementsData, setUniqueRequirementsData] = useState([]);
  const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState(
    []
  );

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
  const [gatePass, setGatePass] = useState(null);
  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeDate, setSelectedSizeDate] = useState([]);
  const [oneCheck, setOneCheck] = useState(0);

  // const [image, setImage] = useState({ preview: "", raw: "" });
  const [image, setImage] = useState([]);
  useEffect(() => {
    loadCompany();
    loadmandatoryinfo();
    loadSampleType();
    loadYear();
    // loadGmtColor("0");
    initialLoadOptions();
    getPolyDate();
    loadmarkertype();
  }, []);

  const loadmarkertype = () => {
    instance.post("sample/get_all_marker_type").then((res) => {
      var result = res.data.res;
      if (result) {
        setMarkerOption(result);
      }
    });
  };

  const initialLoadOptions = () => {
    instance.post("Common/GetDropDownItemUOM").then((res) => {
      var result = res.data.res;
      var measurement = result.filter((element) => {
        return element.label == "INCH" || element.label == "CM";
      });
      console.log(measurement);
      setItemUOMData(measurement);
    });
  };

  const getPolyDate = () => {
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
    setRequisitionDate(reqDate);
    setCurrentDate(today);
    setCommentsDate(today);
  };

  const loadmandatoryinfo = () => {
    return instance.post(`sample/get_mandatory_info`).then((res) => {
      var result = JSON.parse(res.data.res);
      setMandatoryRequirementsData(result);

      const unique = [
        ...new Map(result.map((item) => [item["commoninfoid"], item])).values(),
      ];
      setUniqueRequirementsData(unique);
    });
  };

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadGmtColor = (styleid) => {
    instance
      .post(
        `sample/get_all_materialCollectionColor_byStyle/${encodeURIComponent(
          styleid
        )}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const loadGmtModel = (styleid) => {
    instance
      .post(
        `sample/get_all_materialCollectionModel_byStyle/${encodeURIComponent(
          styleid
        )}`
      )
      .then((res) => setModelOption(res.data.res));
  };

  const loadItem = (styleid) => {
    // initialData.smv = null;
    return instance
      .post(`sample/get_styletype_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => {
        setItemOption(res.data.res);
        // setSelectedItem({ label: res.data.res[0].label, value: res.data.res[0].value });
        // loadGmtType(styleid,res.data.res[0].value)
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
          // setSelectedGmtType({ label: res.data.res[0].label, value: res.data.res[0].value });
          // loadGmtSubType(styleid,styletypeid,res.data.res[0].value)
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
          //loadAdditionalInfo(styleid,styletypeid,gmttypeid,res.data.res[0].value)
          setGmtSubTypeOption(res.data.res);
          //setSelectedGmtSubType({ label: res.data.res[0].label, value: res.data.res[0].value });
          // setFactorySmv(res.data.res[0].smv)
          setInitialData({
            ...initialData,
            smv: res.data.res[0].smv,
          });
        } else {
          toast.error("No Record Found");
        }
      });
  };

  const loadAdditionalInfo = (
    styleid,
    styletypeid,
    gmttypeid,
    gmtsubtypeid
  ) => {
    return instance
      .post(
        `sample/get_additionalinformation_by_styleid/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(styletypeid)}/${encodeURIComponent(
          gmttypeid
        )}/${encodeURIComponent(gmtsubtypeid)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setAdditionalInformationOption(result);
        } else {
          toast.error("No additional information Found");
        }
      });
  };

  const addSizeList = () => {
    if (selectedGmtType.label == "Pant") {
      if (
        // selectedColor.value &&
        selectedSizeDate.value &&
        qty > 0 &&
        inseam != "" &&
        selectedItemUOM.value
      ) {
        const found = sizeDetailsData.some(
          (el) =>
            // el.colorid == selectedColor.value &&
            el.sizeid == selectedSizeDate.value
        );
        if (!found) {
          setSizeDetailsData([
            ...sizeDetailsData,
            {
              id: 0,
              styletypeid: selectedItem.value,
              gmttypeid: selectedGmtType.value,
              gmtsubtypeid: selectedGmtSubType.value,
              factorysmv: factorySmv,
              model: selectedModel.label ? selectedModel.label : "",
              color: selectedColor.label ? selectedColor.label : "",
              colorid: selectedColor.value ? selectedColor.value : 0,
              size: selectedSizeDate.label,
              sizeid: selectedSizeDate.value,
              inseam: inseam ? inseam : 0,
              outseam: outseam ? outseam : 0,
              uomid: parseInt(
                selectedItemUOM.value ? selectedItemUOM.value : 0
              ),
              uom: selectedItemUOM.label,
              remarks: sizeRemarks,
              qty: qty,
            },
          ]);
          setSelectedSizeDate({ label: "", value: 0 });
          setSizeRemarks("");
          setQty(0);
          // setSelectedColor({ label: "", value: "" });
          // setSelectedModel({ label: "", value: "" });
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
    } else {
      if (
        //selectedColor.value &&
        selectedSizeDate.value &&
        qty > 0
      ) {
        const found = sizeDetailsData.some(
          (el) =>
            // el.colorid == selectedColor.value &&
            el.sizeid == selectedSizeDate.value
        );
        if (!found) {
          setSizeDetailsData([
            ...sizeDetailsData,
            {
              id: 0,
              styletypeid: selectedItem.value,
              gmttypeid: selectedGmtType.value,
              gmtsubtypeid: selectedGmtSubType.value,
              factorysmv: factorySmv,
              model: selectedModel.label ? selectedModel.label : "",
              color: selectedColor.label ? selectedColor.label : "",
              colorid: selectedColor.value ? selectedColor.value : 0,
              size: selectedSizeDate.label,
              sizeid: selectedSizeDate.value,
              inseam: inseam ? inseam : 0,
              outseam: outseam ? outseam : 0,
              uomid: parseInt(
                selectedItemUOM.value ? selectedItemUOM.value : 0
              ),
              uom: selectedItemUOM.label,
              remarks: sizeRemarks,
              qty: qty,
            },
          ]);
          setSelectedSizeDate({ label: "", value: 0 });
          setSizeRemarks("");
          setQty(0);
          // setSelectedColor({ label: "", value: "" });
          // setSelectedModel({ label: "", value: "" });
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
    var tableRowData2 = {};

    if (
      selectedItem.value &&
      selectedGmtType.value &&
      selectedGmtSubType.value
    ) {
      const found = styleTypeDetailData.some(
        (el) =>
          el.styletypeid == selectedItem.value &&
          el.gmttypeid == selectedGmtType.value &&
          el.gmtsubtypeid == selectedGmtSubType.value
      );

      if (!found) {
        tableRowData2.id = 0;
        tableRowData2.styletype = selectedItem.label;
        tableRowData2.styletypeid = selectedItem.value;
        tableRowData2.gmttype = selectedGmtType.label;
        tableRowData2.gmttypeid = selectedGmtType.value;
        tableRowData2.gmtsubtype = selectedGmtSubType.label;
        tableRowData2.gmtsubtypeid = selectedGmtSubType.value;
        tableRowData2.factoryforcastsmv = factorySmv;
        tableRowData2.additionalInformationOption = additionalInformationOption;
        tableRowData2.sizeDetailsData = sizeDetailsData;
        tableRowData2.active = 1;

        // tableRowData2.additionalinformation = selectedAdditionalInformation
        setStyleTypeDetailData([...styleTypeDetailData, tableRowData2]);

        setSelectedItem({ label: "", value: 0 });
        setSelectedGmtType({ label: "", value: 0 });
        setSelectedGmtSubType({ label: "", value: 0 });
        setFactorySmv("");
        setAdditionalInformationOption([]);
        setSizeDetailsData([]);
        setSizeData([]);
      } else {
        toast.error(`This Record Already Added`);
      }
    } else {
      toast.error(`This carton is not assort carton`);
    }
  };

  const loadSize = (styleid) => {
    return instance
      .post(`sample/get_sizelist_bystyle/${encodeURIComponent(styleid)}`)
      .then((res) => setSizeData(res.data.res));
  };

  function deleteFile(e) {
    const s = pictures.filter((item, index) => index !== e);
    setPictures(s);

    console.log(s);
  }

  function deleteStyleImg(e) {
    const s = styleImage.filter((item, index) => index !== e);
    setStyleImage(s);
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
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };

  const handleChangeBuyerFileUpload = (e) => {
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        commentsurl: URL.createObjectURL(file),
        commentsfilename: file.name,
      });
    });

    setBuyerFile([...pictures, ...tempArr]);
    // setPicturesShow(true);
  };

  // const InsertGatePassNo = async () => {
  //   const tableName = "Smp_SampleRequisition";

  //   data.id = 0;
  //   data.tableName = tableName;
  //   data.active = 1;
  //   data.ssogno = 0;

  //   var fdata = { ...data, ...globalValue };

  //   await instance
  //     .post(
  //       "stock_balance_declaration/AddUpdateLeftoverSecondGoodsGatePass",
  //       JSON.stringify(fdata)
  //     )
  //     .then((res) => {
  //       if (res.data.res == "Duplicate found") {
  //         toast.error("Duplicate Found");
  //       } else {
  //         setGatePass(res.data.res);

  //         setInitialData({
  //           ...initialData,
  //           gatepass: res.data.res,
  //         });
  //       }
  //     })
  //     .catch((error) => console.log(error));
  // };

  const uploadStyleImage = (e) => {
    const stImage = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      stImage.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });
    console.log("data---" + stImage);
    setStyleImage([...stImage]);
  };

  const onInputChange = (e) => {
    setInitialData({ ...initialData, [e.target.name]: e.target.value });
  };

  const loadSampleType = () => {
    instance.post("sample/get_sampletype").then((res) => {
      setSampleOption(res.data.res);
    });

    setSelectedSample({ label: "", value: 0 });
    setSelectedRoot({ label: "", value: 0 });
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
    setData([]);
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

  const handleChangeBuyer = (buyer, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {
    setStyleOption([]);

    setModelOption([]);
    setSelectedModel({ label: "", value: 0 });
    setBulkModel("0");

    // var buyer = selectedBuyer.value;
    // var season = season;

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
  };

  const resetForm = () => {
    getPolyDate();
    reset();
    // { requisitionDate: currentDate }
    setSelectedSample({ label: "", value: 0 });
    setSelectedRoot({ label: "", value: 0 });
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
    setBuyerOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle([]);
    setModelOption([]);
    setBulkModel("0");
    setSelectedModel({ label: "", value: 0 });
    setSizeDetailsData([]);
    setPrintDetailsData([]);
    setWashDetailsData([]);
    setEmbroideryDetailsData([]);
    setPictures([]);
    setDocumentDetailsData([]);

    setInitialData({
      // requisitionDate: "",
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
    setIsSubmitDisabled(false);
  };

  const deleteStyleDetails = (deletedData, resolve, status) => {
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
                const dataDelete = [...styleTypeDetailData];
                const index = deletedData.tableData.id;
                dataDelete.splice(index, 1);
                setStyleTypeDetailData([...dataDelete]);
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

  // const loadItemSize = () => {
  //   return instance.post(`Grn/get_item_Size`).then((res) => {
  //     var result = res.data.res;

  //     result.unshift({ value: 0, label: "--Size--" });

  //     setItemSizeList(result);
  //   });
  // };

  var sizeColumnsForPant = [
    // {
    //   title: "R3/Color Code",
    //   field: "model",
    //   width: 150,
    // },
    // {
    //   title: "Color",
    //   field: "color",
    //   width: 150,
    // },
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
    // {
    //   title: "R3/Color Code",
    //   field: "model",
    //   width: 200,
    // },
    // {
    //   title: "Color",
    //   field: "color",
    //   width: 150,
    // },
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
      field: "isartwork",
      render: (props, olddata) => {
        return props.isartwork == 1 && props.followastechpack == 0 ? (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row">
                <label
                  htmlFor={"upload-button-artwork" + props.tableData.id}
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
                  id={"upload-button-artwork" + props.tableData.id}
                  style={{ display: "none" }}
                  onChange={(e) => {
                    console.log(props.additionalInfoId);
                    console.log("file >>> ", e.target.files);
                    if (e.target.files.length > 0) {
                      props.artworkdata = e.target.files[0];
                      props.artworkurl = URL.createObjectURL(e.target.files[0]);
                      props.artworkname = e.target.files[0].name;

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

            <div className="form-group col-md-12">
              <div className="form-row pull-left">
                {/* <div className="pull-left"> */}

                <a
                  href={props.artworkurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.artworkurl} alt={props.artworkname} />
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
                      props.densityurl = URL.createObjectURL(e.target.files[0]);
                      props.densityname = e.target.files[0].name;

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
            onChange={(e) => {
              console.log(props.additionalInfoId);
              if (props.followastechpack == 0) {
                props.followastechpack = 1;
                props.datasheetdata = "";
                props.datasheeturl = "";
                props.datasheetname = "";
                props.washrecipedata = "";
                props.washrecipeurl = "";
                props.washrecipename = "";
                props.densitydata = "";
                props.densityurl = "";
                props.densityname = "";
                props.artworkdata = "";
                props.artworkurl = "";
                props.artworkname = "";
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
      field: "isartwork",
      render: (props, olddata) => {
        return (
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row pull-left">
                {/* <div className="pull-left"> */}

                <a
                  href={props.artworkurl}
                  download="Example-PDF-document"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={props.artworkurl} alt={props.artworkname} />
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
            // onChange={ (e)=>{
            //   debugger
            //   console.log(props.additionalInfoId)
            //   if(props.followastechpack== 0){
            //     props.followastechpack = 1 ;
            //   }else{
            //     props.followastechpack = 0 ;
            //   }
            //   setAdditionalInformationOption(()=>[...additionalInformationOption])
            // }
            // }
          />
        );
      },
    },
  ];

  var addToListColumns = [
    {
      title: "Style Type",
      field: "styletype",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Gmt Type",
      field: "gmttype",
      width: "200px",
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
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "Style Size Details",
      field: "operationlist",
      width: "500px",
      render: (rowData) => {
        return (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                // columns={sizeColumns}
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
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  // maxBodyHeight: 400,
                  // actionsColumnIndex: -1,
                  // addRowPosition: "last",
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
                  // row: {
                  //   transition: "all 300ms ease 0s",
                  //  backgroundColor: "white",
                  //  color: "black",
                  //  opacity: "6.2 !important",
                  // },

                  // maxBodyHeight: 400,
                  // actionsColumnIndex: -1,
                  // addRowPosition: "last",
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
            <li className="list-inline-item">
              <button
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
          </ul>
        </div>
      ),
    },
  ];

  const postItemSize = () => {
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
    var mandatorydata = [];

    styleTypeDetailData.forEach((e) => {
      if (e.sizeDetailsData.length > 0) {
        e.sizeDetailsData.forEach((el) => {
          SizeDetalsToPost.push(el);
        });
      }

      if (e.additionalInformationOption.length > 0) {
        e.additionalInformationOption.forEach((el) => {
          AdditionalDetalsToPost.push(el);
        });
      }
    });

    mandatoryRequirementsData.forEach((e) => {
      if (e.ischecked == 1) {
        mandatorydata.push(e);
      }
    });

    if (
      requisitionDate &&
      selectedSample.value &&
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      initialData.buyerDate &&
      selectedStyleType.label &&
      selectedStyle.value &&
      pictures.length > 0 &&
      selectedSampleStatus.label &&
      styleTypeDetailData.length > 0
    ) {
      setIsSubmitDisabled(true);
      var masterData = {};
      masterData.id = 0;
      masterData.gatepass = "";
      masterData.requisitiondate = currentDate;
      masterData.r3code = initialData.r3code;
      masterData.sampletypid = selectedSample.value;
      masterData.sampleTypRootId = parseInt(selectedRoot.value || 0);
      masterData.requisitionno = initialData.requisitionNo;
      masterData.companyid = selectedCompany.value;
      masterData.buyerid = selectedBuyer.value;
      masterData.brandid = selectedBrand.value;
      masterData.year = selectedYear.label;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.article = selectedStyle.label
        ? selectedStyle.label
        : initialData.article;
      masterData.assumedsmv = initialData.smv;
      masterData.itemid = selectedItem.value;
      masterData.colorid = selectedColor.value ? selectedColor.value : 0;
      masterData.model = selectedModel.label ? selectedModel.label : "";
      //  initialData.model;
      masterData.stylestatus = selectedStyleType.label;
      masterData.buyertentativedate = initialData.buyerDate;
      masterData.stage = initialData.stage;
      masterData.trimcarddate = initialData.trimcarddate;
      masterData.materialdate = initialData.materialdate;
      masterData.imageurl = "";
      masterData.sampleoption = selectedSampleStatus.label
        ? selectedSampleStatus.label
        : "";
      masterData.remarks = initialData.remarks;
      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      masterData.documentDetails = image;
      masterData.sizeDetails = SizeDetalsToPost;
      masterData.mandatorydata = mandatorydata;
      const master = { ...masterData, ...globalValue };
      instance
        .post("sample/AddUpdateSampleRequisition", JSON.stringify(master))
        .then((res) => {
          pictures.forEach((elecment) => {
            let form = new FormData();
            form.append("id", 0);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("documentUrl", elecment.url);
            form.append("documenttypeid", parseInt(elecment.documenttypeid));
            form.append("documentname", elecment.documentname);
            form.append("remarks", elecment.remarks ? elecment.remarks : "");
            form.append("active", 1);
            form.append("userid", globalValue.userid);
            form.append("adloginid", globalValue.adloginid);

            instance
              .post("sample/CreateUpdateSampleImageFtpServer", form)
              .then((response) => {
                resetForm();
              });
          });

          buyerFile.forEach((elecment) => {
            let form = new FormData();
            form.append("id", 0);
            form.append("requisitionid", parseInt(res.data.res));
            form.append("File", elecment.data);
            form.append("buyercommentsurl", elecment.commentsurl);
            form.append("emaillink", emailLink);
            form.append("buyercomments", buyerComments);
            form.append("version", 1);
            form.append("commentdate", commentsDate);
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
          });

          AdditionalDetalsToPost.forEach((elecment) => {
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
            form.append("remarks", elecment.remarks ? elecment.remarks : "");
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
          });

          var delayInMilliseconds = 1000; //1 second
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            resetForm();
          }, delayInMilliseconds);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
      setIsSubmitDisabled(false);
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
                          setSelectedRoot({ value: e.label2, label: e.label3 });
                          setSelectedStyle({ label: "", value: 0 });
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
                    Assign Company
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
                          loadBuyerOptions();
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
                          handleChangeBuyer(e.value, selectedYear.label);
                          loadBrand(e.value);
                          loadSampleReqNo(selectedCompany.value, e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          setSelectedItem({ label: "", value: 0 });
                          setItemOption([]);
                          initialData.smv = null;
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
                            handleChangeBuyer(selectedBuyer.value, e.label);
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
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value,
                              selectedSample.value
                            );
                            // loadSize(e.value);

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

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div
                  className="row form-group"
                  // style={{
                  //   backgroundColor: "#e6ccb3",
                  //   height: "50px",
                  //   paddingTop: "5px",
                  // }}
                >
                  <label className="col-md-4  control-label required">
                    Style/CC/Article :
                  </label>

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
                            loadItem(e.value);
                            loadGmtColor(e.value);
                            loadGmtModel(e.value);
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

                  {/* <div className="col-md-1 text-right">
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
                      disabled = {selectedStyle.value?true:false}
                      type="text"
                      style={inputStyle}
                      name="article"
                      value={selectedStyle.label?selectedStyle.label:initialData.article}
                      onChange={onInputChange}
                    
                    />
                  </div> */}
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
                    min={new Date().toISOString().slice(0, 16)}
                    value={initialData.buyerDate}
                    onChange={onInputChange}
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

            {/* <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Gate Pass:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="gatepass"
                    value={initialData.gatepass}
                    onChange={onInputChange}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}

            {/* <div className="form-row pt-3"> */}
            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  style={{ height: "30px", paddingTop: "5px" }}
                  className="btn btn-primary"
                  onClick={(e) => {
                    postSaveFn();
                  }}
                  disabled={isSubmitDisabled}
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
            {/* </div> */}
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
              label="Style Type Details"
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
            <Tab
              style={{
                backgroundColor: "#ddc8c8",
                fontWeight: "bolder",
                fontSize: "16px",
              }}
              label="Mandatory Requirements"
              {...a11yProps(3)}
            />
            <Tab
              style={{
                backgroundColor: "rgb(255 255 255)",
                fontWeight: "bolder",
                fontSize: "16px",
                color: "#3f51b5",
              }}
              label="Model/Color"
              {...a11yProps(4)}
            />
          </Tabs>
        </AppBar>

        <TabPanel value={value} index={0} dir={theme.direction}>
          <div className="form-row">
            <div
              className="form-group col-md-12"
              style={{ backgroundColor: "rgb(217 213 210)", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Style Type:
                      </label>
                    </div>
                    <div className="col-md-8 ">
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
                            options={itemOption}
                            onChange={(e) => {
                              loadGmtType(selectedStyle.value, e.value);
                              setSelectedGmtType({ label: "", value: 0 });
                              setSelectedItem({
                                label: e.label,
                                value: e.value,
                              });
                              setFactorySmv("");
                              setAdditionalInformationOption([]);
                              setSizeDetailsData([]);
                              initialData.smv = e.smv;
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
                      <label className="control-label required">
                        Gmt. Type:
                      </label>
                    </div>
                    <div className="col-md-8 ">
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
                            options={gmtTypeOption}
                            onChange={(e) => {
                              loadGmtSubType(
                                selectedStyle.value,
                                selectedItem.value,
                                e.value
                              );
                              setFactorySmv("");
                              setSelectedGmtSubType({ label: "", value: 0 });
                              setAdditionalInformationOption([]);
                              setSizeDetailsData([]);
                              setSelectedGmtType({
                                label: e.label,
                                value: e.value,
                              });
                              initialData.smv = e.smv;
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
                      <label className="control-label required">
                        Gmt. Sub Type:
                      </label>
                    </div>
                    <div className="col-md-8 ">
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
                            options={gmtSubTypeOption}
                            onChange={(e) => {
                              setSelectedGmtSubType({
                                label: e.label,
                                value: e.value,
                              });
                              setAdditionalInformationOption([]);
                              setSizeDetailsData([]);
                              loadSize(selectedStyle.value);
                              loadAdditionalInfo(
                                selectedStyle.value,
                                selectedItem.value,
                                selectedGmtType.value,
                                e.value
                              );
                              setFactorySmv(e.smv);
                              initialData.smv = e.smv;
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
                        disabled={
                          selectedRoot.value !== "1" && selectedRoot.value
                            ? false
                            : true
                        }
                        type="number"
                        style={inputStyle}
                        name="factorySmv"
                        min="0"
                        step="0.01"
                        value={factorySmv}
                        onChange={(e) => {
                          setFactorySmv(parseFloat(e.target.value));
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-12">
              <div className="form-row pt-2">
                {/* <div className="form-group col-md-3">
                  <div className="row">
                  <div className="col-md-4 text-right">
                  <label className="control-label">
                        R3/Gmt Color Code:
                      </label>
                      </div>
                    <div className="col-md-8 ">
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
                            options={modelOption}
                            onChange={(e) => {
                              setSelectedModel({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedModel.value,
                              label: selectedModel.label,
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
                    {model ? (
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Gmt Color:
                        </label>
                      </div>
                    ) : (
                      <div className="col-md-4 text-right">
                        <label className="control-label required">
                          Gmt Color:
                        </label>
                      </div>
                    )}
                    <div className="col-md-8 ">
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
                      <label className="control-label required">
                        Gmt Size:
                      </label>
                    </div>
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

                <div
                  hidden={selectedGmtType.label == "Pant" ? false : true}
                  className="form-group col-md-3"
                >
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
                <div
                  hidden={selectedGmtType.label == "Pant" ? false : true}
                  className="form-group col-md-3"
                >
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
                <div
                  hidden={selectedGmtType.label == "Pant" ? false : true}
                  className="form-group col-md-3"
                  title="Unit of Measurement"
                >
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">UOM:</label>
                    </div>
                    <div className="col-md-8 ">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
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
                        value={qty}
                        // defaultValue={qty}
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

                <div
                  className={
                    selectedGmtType.label == "Pant"
                      ? "form-group col-md-12"
                      : "form-group col-md-3"
                  }
                >
                  <button
                    className={
                      selectedGmtType.label == "Pant"
                        ? "btn btn-primary pull-right"
                        : "btn btn-primary pull-left"
                    }
                    onClick={addSizeList}
                    style={{ height: "35px", paddingTop: "5px" }}
                  >
                    {" "}
                    <i className="fa fa-plus-circle"></i> Add Item
                  </button>
                </div>
              </div>
            </div>

            <div className="form-group col-md-4">
              {sizeDetailsData.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        // title="Size List"
                        // nodeRef={nodeRef}
                        // columns={sizeColumns}
                        columns={
                          selectedGmtType.label == "Pant"
                            ? sizeColumnsForPant
                            : sizeColumns
                        }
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
            <div className="form-group col-md-8">
              {additionalInformationOption.length > 0 ? (
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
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

            {sizeDetailsData.length > 0 ? (
              <div className="form-group col-md-12">
                <button
                  className="btn btn-primary pull-right"
                  onClick={() => {
                    addStyleTypeDetailsToList();
                    // InsertGatePassNo();
                  }}
                  style={{ height: "35px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Add To List
                </button>
              </div>
            ) : (
              ""
            )}

            {styleTypeDetailData.length > 0 ? (
              <div
                className="form-group col-md-12"
                style={{ borderTop: "5px solid black", paddingTop: "10px" }}
              >
                {/* <div> */}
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

                {/* </div> */}
              </div>
            ) : (
              ""
            )}
          </div>
        </TabPanel>

        <TabPanel value={value} index={1} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              {/* className="pull-right" */}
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
                // multiple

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
                                  onClick={() => deleteFile(index)}
                                  type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Delete"
                                >
                                  <i className="fa fa-trash"></i>
                                </button>
                              </div>

                              <div
                                className="form-group col-md-9"
                                style={{ border: "2px solid black" }}
                              >
                                <img
                                  src={imgurl.url}
                                  alt={imgurl.documentname}
                                  // width="150"
                                  // height="150"
                                  // style={{ border: "2px solid black" }}
                                />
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
                                  value={imgurl.remarks}
                                  onChange={(e) => {
                                    imgurl.remarks = e.target.value;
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
              {/* className="pull-right" */}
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
                                  onClick={() => deleteFile(index)}
                                  type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Delete"
                                >
                                  <i className="fa fa-trash"></i>
                                </button>
                              </div>

                              <div className="form-group col-md-10">
                                <img
                                  src={imgurl.url}
                                  alt={imgurl.documentname}
                                  width="150"
                                  height="150"
                                  style={{ border: "2px solid black" }}
                                />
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

                              <div className="form-group col-md-10">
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
                          </div>
                        </div>
                      )
                  )
                : ""}

              <br />
            </div>
            <div className="form-group col-md-2">
              {/* className="pull-right" */}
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
                id="upload-button-3"
                accept="application/pdf"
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
                                  onClick={() => deleteFile(index)}
                                  type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Delete"
                                >
                                  <i className="fa fa-trash"></i>
                                </button>
                              </div>

                              <div
                                className="form-group col-md-9"
                                style={{ border: "2px solid black" }}
                              >
                                <img
                                  src={imgurl.url}
                                  alt={imgurl.documentname}
                                  // width="150"
                                  // height="150"
                                  // style={{ border: "2px solid black" }}
                                />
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
                                  value={imgurl.remarks}
                                  onChange={(e) => {
                                    imgurl.remarks = e.target.value;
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

            <div className="form-group col-md-2">
              {/* className="pull-right" */}
              <label htmlFor="upload-button-4">
                <>
                  <span className="fa-stack fa-2x mt-3 mb-2">
                    <i className="fas fa-circle fa-stack-2x" />
                    <i className="fas fa-store fa-stack-1x fa-inverse" />
                  </span>
                  <h5 className="text-center">Measurement Chart</h5>
                </>
              </label>
              <input
                multiple
                type="file"
                id="upload-button-4"
                accept="application/pdf"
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
                                  onClick={() => deleteFile(index)}
                                  type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Delete"
                                >
                                  <i className="fa fa-trash"></i>
                                </button>
                              </div>

                              <div
                                className="form-group col-md-9"
                                style={{ border: "2px solid black" }}
                              >
                                <img
                                  src={imgurl.url}
                                  alt={imgurl.documentname}
                                  // width="150"
                                  // height="150"
                                  // style={{ border: "2px solid black" }}
                                />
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
                                  value={imgurl.remarks}
                                  onChange={(e) => {
                                    imgurl.remarks = e.target.value;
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

            <div className="form-group col-md-2">
              {/* className="pull-right" */}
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
                id="upload-button-5"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  handleChangeUpload(e, 5);
                }}
              />

              {pictures.length > 0
                ? pictures.map(
                    (imgurl, index) =>
                      imgurl.documenttypeid == 5 && (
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
                                  onClick={() => deleteFile(index)}
                                  type="button"
                                  data-toggle="tooltip"
                                  data-placement="top"
                                  title="Delete"
                                >
                                  <i className="fa fa-trash"></i>
                                </button>
                              </div>

                              <div className="form-group col-md-9">
                                <img
                                  style={{ height: "100px", width: "100px" }}
                                  src={imgurl.url}
                                  alt={imgurl.documentname}
                                  // width="150"
                                  // height="150"
                                  // style={{ border: "2px solid black" }}
                                />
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
                                  value={imgurl.remarks}
                                  onChange={(e) => {
                                    imgurl.remarks = e.target.value;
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
                  <label className="control-label">Email Link:</label>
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
                          <div className="form-group col-md-3">
                            {/* <button
              style={{ padding: ".25rem .4rem",
              fontSize: ".875rem",
              lineHeight: "1.6",
              borderRadius: ".2rem"}}
                className="btn btn-danger m-0 rounded-0"
                onClick={() => deleteFile(index)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button> */}
                          </div>

                          <div
                            className="form-group col-md-9"
                            // style={{border: "2px solid black" }}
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
          </div>
        </TabPanel>

        <TabPanel value={value} index={3} dir={theme.direction}>
          <div className="form-row pt-1">
            {/* {uniqueRequirementsData.length > 0
         ? uniqueRequirementsData.map((element, index) => ( */}

            <div className="form-group col-md-3">
              <h3>Gmt. Special Instruction</h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 1 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.ischecked === 0 ? "" : "checked"}
                          onChange={(e) => {
                            if (em.ischecked == 0) {
                              em.ischecked = 1;
                            } else {
                              em.ischecked = 0;
                            }
                            setMandatoryRequirementsData(() => [
                              ...mandatoryRequirementsData,
                            ]);
                          }}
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
              <h3>Fabric Special Instruction</h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 2 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.ischecked === 0 ? "" : "checked"}
                          onChange={(e) => {
                            if (em.ischecked == 0) {
                              em.ischecked = 1;
                            } else {
                              em.ischecked = 0;
                            }
                            setMandatoryRequirementsData(() => [
                              ...mandatoryRequirementsData,
                            ]);
                          }}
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
              <h3>Body Parts Special Instruction</h3>
              {mandatoryRequirementsData.map(
                (em, index) =>
                  em.commoninfoid == 3 && (
                    <div className="row">
                      <div className="col-md-1">
                        <input
                          type="checkbox"
                          id="followastechpack"
                          style={{ height: "28px", width: "20px" }}
                          checked={em.ischecked === 0 ? "" : "checked"}
                          onChange={(e) => {
                            if (em.ischecked == 0) {
                              em.ischecked = 1;
                            } else {
                              em.ischecked = 0;
                            }
                            setMandatoryRequirementsData(() => [
                              ...mandatoryRequirementsData,
                            ]);
                          }}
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
              <h3>Marker Type</h3>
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
                          checked={em.ischecked === 0 ? "" : "checked"}
                          onChange={(e) => {
                            if (em.ischecked == 0 && oneCheck == 0) {
                              em.ischecked = 1;
                              setOneCheck(1);
                            } else if (em.ischecked == 0 && oneCheck == 1) {
                              em.ischecked = 0;
                            } else {
                              em.ischecked = 0;
                              setOneCheck(0);
                            }

                            setMandatoryRequirementsData(() => [
                              ...mandatoryRequirementsData,
                            ]);
                          }}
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
        </TabPanel>

        <TabPanel value={value} index={4} dir={theme.direction}>
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">R3/Gmt Color Code:</label>
                </div>
                <div className="col-md-8 ">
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
                        options={modelOption}
                        onChange={(e) => {
                          setSelectedModel({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedModel.value,
                          label: selectedModel.label,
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
                  <label className="control-label">Gmt Color:</label>
                </div>
                <div className="col-md-8 ">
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
          </div>
        </TabPanel>
      </div>
    </>
  );
}
export default SampleRequisitionCreate;
