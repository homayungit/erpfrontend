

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


function a11yProps(index) {
    return {
        id: `full-width-tab-${index}`,
        "aria-controls": `full-width-tabpanel-${index}`,
    };
}

function SampleSmvEdit() {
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
        history.goBack();
        //window.close();
        reset();
    };
    const handleDownload = async (fileName) => {
        debugger
        try {
            const response = await fetch(`${process.env.REACT_APP_BACKEND_API}sample/DownloadFileS/${encodeURIComponent(fileName)}`);
            const blob = await response.blob();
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
    const [isSubmitDisable, setIsSubmitDisable] = useState(false);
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

    const [sampleStatusOption, setSampleStatusOption] = useState([{ label: "With Sample", value: 1 }, { label: "Without Sample", value: 2 },]);
    const [selectedSampleStatus, setSelectedSampleStatus] = useState({
        label: "", value: 0,
    });

    const [qty, setQty] = useState(null);
    const [sizeRemarks, setSizeRemarks] = useState("");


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

    const [uniqueRequirementsData, setUniqueRequirementsData] = useState([]);
    const [mandatoryRequirementsData, setMandatoryRequirementsData] = useState([]);
    const [buyerCommentsData, setBuyerCommentsData] = useState([]);
    const [commentsDate, setCommentsDate] = useState(null);
    const [buyerComments, setBuyerComments] = useState(null);
    const [emailLink, setEmailLink] = useState(null);

    const [sizeData, setSizeData] = useState([]);
    const [selectedSizeDate, setSelectedSizeDate] = useState([]);
    const [gmtTypeOption, setGmtTypeOption] = useState([]);
    const [selectedGmtType, setSelectedGmtType] = useState({ label: "", value: 0 });

    const [factorySmv, setFactorySmv] = useState();
    const [oneCheck, setOneCheck] = useState(0);



    // const [image, setImage] = useState({ preview: "", raw: "" });
    const [image, setImage] = useState([]);
    useEffect(() => {
        loadCompany();
        loadBuyerOptions();
        loadSampleType();
        loadYear();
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
            .post(`sample/get_sampleReq_by_masterid/${encodeURIComponent(Id)}`)
            .then((res) => {
                debugger;
                var result = JSON.parse(res.data.res);
                loadRequisitionDetails()
                setData(result[0]);
                loadItem(result[0].StyleId);
                setMandatoryRequirementsData(result[0].mandatoryRequirements);
                result[0].mandatoryRequirements.forEach((em) => {
                    if (em.commoninfoid == 4 && em.active == 1) {
                        setOneCheck(() => 1);
                    }
                })

                if (result[0].mandatoryRequirements.length > 0) {
                    const unique = [...new Map(result[0].mandatoryRequirements.map(item =>
                        [item['commoninfoid'], item])).values()];
                    setUniqueRequirementsData(unique);
                }

                loadGmtColor(result[0].StyleId);
                loadGmtModel(result[0].StyleId);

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
                setPictures(result[0].documentDetails);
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
                setSelectedStyleType({ label: result[0].StyleStatus, value: 0 });
                setSelectedSampleStatus({ label: result[0].SampleOption, value: 0 });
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
                    imgform.append("imageurl", result[0].imageurl);
                    imgform.append("userid", globalValue.userid);
                    imgform.append("adloginid", globalValue.adloginid);
                    instance
                        .post(
                            `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(result[0].imageurl)}`,
                            imgform
                        )
                        .then((response) => { });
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
                                `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(elecment.url)}`,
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
            .post(`sample/get_requisitiondetails_by_styleid/${encodeURIComponent(Id)}`)
            .then((res) => {
                var result = [];
                var initialValue = JSON.parse(res.data.res);
                if (initialValue)
                    result = initialValue//.filter((val) => parseFloat(val.factoryforcastsmv) == 0);
                if (result.length > 0) {
                    var sizeDtl = result[0].sizeDetailsData;
                    setStyleTypeDetailData(result);
                    setSelectedModel({ label: sizeDtl[0].model, value: sizeDtl[0].id });
                    setSelectedColor({ label: sizeDtl[0].color, value: sizeDtl[0].colorid });

                    if (result.length > 0) {
                        result.forEach((elecment) => {

                            elecment.additionalInformationOption.forEach((el) => {

                                let form = new FormData();
                                form.append("requisitionid", parseInt(Id));
                                form.append("artworkurl", el.artworkurl ? el.artworkurl : '');
                                form.append("densityurl", el.densityurl ? el.densityurl : '');
                                form.append("washrecipeurl", el.washrecipeurl ? el.washrecipeurl : '');
                                form.append("datasheeturl", el.datasheeturl ? el.datasheeturl : '');



                                if (el.artworkurl != '') {
                                    instance
                                        .post(
                                            `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(el.artworkurl)}`,
                                            form
                                        )
                                        .then((response) => {
                                            console.log(response);
                                        });
                                }
                                if (el.densityurl != '') {
                                    instance
                                        .post(
                                            `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(el.densityurl)}`,
                                            form
                                        )
                                        .then((response) => {
                                            console.log(response);
                                        });
                                }
                                if (el.washrecipeurl != '') {
                                    instance
                                        .post(
                                            `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(el.washrecipeurl)}`,
                                            form
                                        )
                                        .then((response) => {
                                            console.log(response);
                                        });
                                }
                                if (el.datasheeturl != '') {
                                    instance
                                        .post(
                                            `sample/DownloadImageFromFtpServer/${encodeURIComponent(Id)}/${encodeURIComponent(el.datasheeturl)}`,
                                            form
                                        )
                                        .then((response) => {
                                            console.log(response);
                                        });
                                }


                            })



                        });
                    }



                } else {
                    toast.error('Size and Additional Info Not Found')
                }
            });
    };




    const loadGmtType = (styleid, styletypeid) => {
        return instance
            .post(`sample/get_gmtype_bystyle/${encodeURIComponent(styleid)}/${encodeURIComponent(styletypeid)}`)
            .then((res) => {
                var result = res.data.res
                if (result) {
                    setGmtTypeOption(res.data.res);
                    loadGmtSubType(styleid, styletypeid, res.data.res[0].value)
                } else {
                    toast.error('No Record Found')
                }
            });
    };

    const loadGmtSubType = (styleid, styletypeid, gmttypeid) => {
        debugger
        return instance
            .post(`sample/get_gmsubtype_bystyle/${encodeURIComponent(styleid)}/${encodeURIComponent(styletypeid)}/${encodeURIComponent(gmttypeid)}`)
            .then((res) => {
                var result = res.data.res
                if (result) {
                    setGmtSubTypeOption(res.data.res);
                } else {
                    toast.error('No Record Found')
                }
            });
    };



    const loadCompany = () => {
        instance
            .post(`Common/get_poly_company/${encodeURIComponent("0")}`)
            .then((res) => setCompanyOption(res.data.res));
    };

    const loadGmtColor = (styleid) => {
        instance
            .post(`sample/get_all_materialCollectionColor_byStyle/${encodeURIComponent(styleid)}`)
            .then((res) => setColorOption(res.data.res));
    };

    const loadGmtModel = (styleid) => {
        instance
            .post(`sample/get_all_materialCollectionModel_byStyle/${encodeURIComponent(styleid)}`)
            .then((res) => setModelOption(res.data.res));
    };

    const loadItem = (styleid) => {
        debugger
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




    const loadSize = (search, styletypeid, gmttypeid, gmtsubtypeid) => {


        const found = styleTypeDetailData.some(
            (el) =>
                el.styletypeid == styletypeid && el.gmttypeid == gmttypeid && el.gmtsubtypeid == gmtsubtypeid
        );
        if (!found) {
            return instance
                .post(`sample/get_sizelist_bystyle/${encodeURIComponent(search)}`)
                .then((res) => setSizeData(res.data.res));
        }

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
            .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
            .then((res) => setBrandOption(res.data.res));
    };

    const loadSampleReqNo = (company, buyer) => {
        debugger;
        if (company) {
            instance
                .post(`sample/get_sampleReqNo/${encodeURIComponent(company)}/${encodeURIComponent(buyer)}`)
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
                `sample/get_all_stylelist/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(brand)}`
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
                `RequirementSheet/get_gmt_size_for_requirementsheet/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(styleValue)}/${ordergroupValue == "" ?
                    encodeURIComponent("0") :
                    encodeURIComponent(ordergroupValue)
                }/${poVal == "" ?
                    encodeURIComponent("0") :
                    encodeURIComponent(poVal)}/${operation == "" ?
                        encodeURIComponent("0") :
                        encodeURIComponent(operation)
                }/${encodeURIComponent("0")}/${selectedBrand.value ?
                    encodeURIComponent(selectedBrand.value) :
                    encodeURIComponent("0")}`
            )
            .then((res) => setModelOption(res.data.res));
        // setData([]);
    };



    var sizeColumnsForPant = [
        {
            title: "Size",
            field: "size",
            width: 150,
            cellStyle: {
                paddingLeft: "5px"
            },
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
        //   title: "Model",
        //   field: "model",
        // },
        // {
        //   title: "Color",
        //   field: "color",
        // },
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
                                    id={el.tableData.id + 'sdfg ssdfg sdfglk sdfg'}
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
                                        id={el.tableData.id + 'sdfg ssdfg sdfglk sdfg'}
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
                                        ImageBaseURL + "SampleImages/" + props.densityurl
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
                                        ImageBaseURL + "SampleImages/" + props.washrecipeurl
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
                                        ImageBaseURL + "SampleImages/" + props.datasheeturl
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
                        style={{ height: "28px", width: "20px" }}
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
            render: (rowData) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        name="smv"
                        min="0"
                        value={parseFloat(rowData.factoryforcastsmv)}
                        onChange={(e) => {

                            rowData.factoryforcastsmv = parseFloat(e.target.value);
                            setStyleTypeDetailData([...styleTypeDetailData]);
                        }}
                        ref={register}
                    />
                );
            },
        },



        {
            title: "Style Size Details",
            field: "operationlist",
            // width: "500px",
            // paddingRight: "5px",
            // paddingLeft: "5px",
            render: (rowData) => {
                return (
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                            <MaterialTable
                                columns={rowData.gmttype == 'Pant' ? sizeColumnsForPant : sizeColumns}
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



    const postSmv = () => {
        setIsSubmitDisable(true);
        const smvData = [];
        var totalSmv = 0;
        styleTypeDetailData.map((val) => {
            if (parseFloat(val.factoryforcastsmv) > 0) {
                totalSmv = totalSmv + parseFloat(val.factoryforcastsmv);
                smvData.push({
                    reqid: Id,
                    styletypeid: val.styletypeid,
                    gmttypeid: val.gmttypeid,
                    gmtsubtypeid: val.gmtsubtypeid,
                    smv: parseFloat(val.factoryforcastsmv)
                });
            }
        })

        const reqMasterData = {
            reqid: Id,
            totalSmv: totalSmv,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
            detailsData: smvData
        };

        if (totalSmv > 0) {
            instance
                .post("PaperLayout/SampleReqSmvUpdate", JSON.stringify(reqMasterData))
                .then((response) => {
                    var resl = parseInt(response.data.res);
                    if (resl > 0) {
                        toast.success(`Successfully Saved !!!`);
                        setTimeout(function () {
                            backToList();
                        }, 1000);
                    } else {
                        toast.error("Failed to Save !!!");
                        setIsSubmitDisable(false);
                    }
                })
                .catch((error) => {
                    setIsSubmitDisable(false);
                });
        } else {
            toast.error("Please Enter Smv");
            setIsSubmitDisable(false);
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
                                        defaultValue={requisitionDate}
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
                                                isDisabled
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
                                                isDisabled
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



                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Style Status:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                isDisabled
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
                                        readOnly
                                        type="datetime-local"
                                        style={inputStyle}
                                        name="BuyerTentativeDate"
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
                                                isDisabled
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
                                        readOnly
                                        rows="4"
                                        type="text"
                                        style={inputStyle}
                                        name="Remarks"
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
                                    style={{ height: "30px", paddingTop: "5px" }}
                                    className="btn btn-primary"
                                    disabled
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
                                color: "#3f51b5"
                            }}
                            label="Model/Color"
                            {...a11yProps(4)}
                        />
                    </Tabs>
                </AppBar>

                <TabPanel value={value} index={0} dir={theme.direction}>
                    <div className="form-row">

                        {styleTypeDetailData.length > 0 ? (
                            //  <div className="form-group col-md-12" style={ additionalUpdateBtn == true?  {borderTop : "5px solid black"}:{},  paddingTop:"10px" }>
                            <div className="form-group col-md-12" style={{ borderTop: additionalUpdateBtn == true ? "5px solid black" : '', paddingTop: "10px" }}>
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
                                    <div style={{ height: "10px" }} />
                                    <div className="col-md-12">
                                        <button
                                            className="btn btn-success rounded pull-right"
                                            type="button"
                                            data-toggle="tooltip"
                                            data-placement="top"
                                            title="Submit"
                                            isDisabled={isSubmitDisable}
                                            onClick={() => {
                                                postSmv();
                                            }}
                                        >Submit
                                        </button>
                                    </div>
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
                                type=""
                                accept="application/pdf"
                                id="upload-button-1"
                                style={{ display: "none" }}
                            />

                            {pictures.length > 0
                                ? pictures.map((imgurl, index) => (
                                    imgurl.documenttypeid == 1 && (

                                        <div className="form-row pt-1">

                                            <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-9 " style={{ border: "2px solid black" }}>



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
                                                            readOnly
                                                            rows="4"
                                                            type="text"
                                                            style={inputStyle}
                                                            placeholder="Comments"
                                                            name="remarks"
                                                            value={
                                                                imgurl.remarks == "undefined" ? "" : imgurl.remarks
                                                            }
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
                                type=""
                                id="upload-button-2"
                                style={{ display: "none" }}
                            />

                            {pictures.length > 0
                                ? pictures.map((imgurl, index) => (
                                    imgurl.documenttypeid == 2 && (

                                        <div className="form-row pt-1">

                                            <div className="form-group col-md-12">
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
                                                            style={{ border: "2px solid black", color: "#1890ff" }}
                                                        />
                                                        {/* </a> */}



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
                                                            readOnly
                                                            rows="4"
                                                            type="text"
                                                            style={inputStyle}
                                                            placeholder="Comments"
                                                            name="remarks"
                                                            value={
                                                                imgurl.remarks == "undefined" ? "" : imgurl.remarks
                                                            }
                                                            ref={register({ required: true })}
                                                        />
                                                    </div>

                                                </div>
                                            </div>


                                        </div>



                                    )

                                ))
                                : ""}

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
                            <input
                                multiple
                                type=""
                                accept="application/pdf"
                                id="upload-button-3"
                                style={{ display: "none" }}
                            />

                            {pictures.length > 0
                                ? pictures.map((imgurl, index) => (
                                    imgurl.documenttypeid == 3 && (

                                        <div className="form-row pt-1">

                                            <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-9 " style={{ border: "2px solid black" }}>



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
                                                            readOnly
                                                            rows="4"
                                                            type="text"
                                                            style={inputStyle}
                                                            placeholder="Comments"
                                                            name="remarks"
                                                            value={
                                                                imgurl.remarks == "undefined" ? "" : imgurl.remarks
                                                            }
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
                            <input
                                multiple
                                type=""
                                accept="application/pdf"
                                id="upload-button-4"
                                style={{ display: "none" }}
                            />

                            {pictures.length > 0
                                ? pictures.map((imgurl, index) => (
                                    imgurl.documenttypeid == 4 && (

                                        <div className="form-row pt-1">

                                            <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-9 " style={{ border: "2px solid black" }}>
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
                                                            readOnly
                                                            rows="4"
                                                            type="text"
                                                            style={inputStyle}
                                                            placeholder="Comments"
                                                            name="remarks"
                                                            value={
                                                                imgurl.remarks == "undefined" ? "" : imgurl.remarks
                                                            }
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
                                type=""
                                accept="image/*"
                                id="upload-button-5"
                                style={{ display: "none" }}
                            />

                            {pictures.length > 0
                                ? pictures.map((imgurl, index) => (
                                    imgurl.documenttypeid == 5 && (

                                        <div className="form-row pt-1">

                                            <div className="form-group col-md-12">
                                                <div className="row">
                                                    <div className="form-group col-md-9 "   >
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
                                                                style={{ height: "100px", width: "100px" }}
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
                                                            readOnly
                                                            rows="4"
                                                            type="text"
                                                            style={inputStyle}
                                                            placeholder="Comments"
                                                            name="remarks"
                                                            value={
                                                                imgurl.remarks == "undefined" ? "" : imgurl.remarks
                                                            }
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
                                        readOnly
                                        type="date"
                                        style={inputStyle}
                                        name="commentsDate"
                                        value={commentsDate}
                                        onChange={(e) => { setCommentsDate(e.target.value) }}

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
                                        readOnly
                                        rows="4"
                                        type="text"
                                        style={inputStyle}
                                        name="buyerComments"
                                        value={buyerComments}
                                        onChange={(e) => { setBuyerComments(e.target.value) }}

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
                                        readOnly
                                        rows="4"
                                        type="text"
                                        style={inputStyle}
                                        name="emailLink"
                                        value={emailLink}
                                        onChange={(e) => { setEmailLink(e.target.value) }}
                                    />
                                </div>
                            </div>

                        </div>


                        <div className="form-group col-md-3">
                            <label htmlFor="upload-button-buyercomments" style={{ paddingLeft: "140px" }}>
                                <>
                                    <span className="fa-stack fa-2x mt-3 mb-2">
                                        <i className="fas fa-circle fa-stack-2x" />
                                        <i className="fas fa-store fa-stack-1x fa-inverse" />
                                    </span>
                                    <h5 className="text-center">Upload File</h5>
                                </>
                            </label>
                            <input

                                type=""
                                // accept="application/pdf"
                                id="upload-button-buyercomments"
                                style={{ display: "none" }}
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
                                                        style={{
                                                            height: '90px',
                                                            width: '90px'
                                                        }}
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

                <TabPanel value={value} index={3} dir={theme.direction}>


                    {uniqueRequirementsData.length > 0 && (
                        <div className="form-row pt-1">
                            <div className="form-group col-md-3">
                                <h3 >Gmt. Special Instruction</h3>
                                {mandatoryRequirementsData.map((em, index) => (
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

                                ))}
                            </div>

                            <div className="form-group col-md-3">
                                <h3 >Fabric Special Instruction</h3>
                                {mandatoryRequirementsData.map((em, index) => (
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

                                ))}
                            </div>

                            <div className="form-group col-md-3">
                                <h3 >Body Parts Special Instruction</h3>
                                {mandatoryRequirementsData.map((em, index) => (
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

                                ))}
                            </div>

                            <div className="form-group col-md-3">
                                <h3 >Marker Type</h3>
                                {mandatoryRequirementsData.map((em, index) => (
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

                                ))}
                            </div>
                        </div>
                    )}





                </TabPanel>

                <TabPanel value={value} index={4} dir={theme.direction}>

                    <div className="form-row pt-1">

                        <div className="form-group col-md-3">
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
                                                isDisabled
                                                styles={{
                                                    menu: (provided) => ({
                                                        ...provided,
                                                        zIndex: 9999,
                                                    }),
                                                }}

                                                options={modelOption}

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
                                    <label className="control-label">
                                        Gmt Color:
                                    </label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        control={control}
                                        name="seasonid"
                                        render={() => (
                                            <Select
                                                isDisabled
                                                styles={{
                                                    menu: (provided) => ({
                                                        ...provided,
                                                        zIndex: 9999,
                                                    }),
                                                }}
                                                options={colorOption}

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
export default SampleSmvEdit;


