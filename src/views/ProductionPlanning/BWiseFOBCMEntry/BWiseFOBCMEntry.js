import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import { Button } from "react-bootstrap";
import MaterialTable from "material-table";
import makeAnimated from 'react-select/animated';
import { Add as AddIcon, Delete, TrendingUpTwoTone } from "@material-ui/icons";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import moment from "moment-timezone";
import ErrorList from "antd/lib/form/ErrorList";

require("./styles.css");


function BWiseFob() {
    const history = useHistory();
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };
    const schema = Yup.object().shape({
        year: Yup.string().required("Please Select Year"),
        buyer: Yup.string().required("Please Select Byer"),
        season: Yup.string().required("Please Select Season"),
        style: Yup.object().shape({
            value: Yup.string().required("Please Select Style"),
        }),
        color: Yup.object().shape({
            label: Yup.string().required("Please Select Color"),
        }),
        size: Yup.object().shape({
            label: Yup.string().required("Please Select Size"),
        }),
        priceIn: Yup.object().shape({
            label: Yup.string().required("Please Select Price In"),
        }),
    });
    const [dataGrid, setDataGrid] = useState([]);
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const globalValue = useContext(GlobalValue);
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

    const [year, setYear] = useState([]);
    const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
    const [detailShow, setDetailShow] = useState(false);
    const [formShow, setFormShow] = useState(false);

  

    const getYear = () => {
        instance.post("Common/GetYear").then((res) => {
            setYear(res.data.res);
            var data = res.data.res;
            var date = new Date().toLocaleString("en-us", {
                month: "long",
                year: "numeric",
                day: "numeric",
            });

            data.forEach((element) => {
                if (element.label === date.split(" ")[2]) {
                    setSelectedYear(element);
                }
            });
        });
    };

    const backToList = () => {
        history.goBack();
        reset();

    }
    const handleError = () => {
        debugger
        if (errorList.length > 0) {
            var blob = new Blob(
                errorList.map((v) => {
                    return [v.error] + "\n";
                }),
                { type: "text/plain" }
            );
            var url = window.URL.createObjectURL(blob);
            var a = document.createElement("a");
            a.href = url;
            a.download =
                "CheckList-" +
                moment(Date.now()).format("DD-MM-yyyy h:mm:ss") +
                ".txt";
            a.click();
            a.click();
        } else {
            toast.error("Value is zero")
        }
    }

    const [errorList, setErrorList] = useState([])
    const [seasonOption, setSeasonOption] = useState([])
    const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })
    const [styleOption, setStyleOption] = useState([])
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" })
    const [colorOption, setColorOption] = useState([])
    const [selectedColor, setSelectedColor] = useState({ label: "", value: "" })
    const [sizeOption, setSizeOption] = useState(null);
    const [selectedSize, setSelectedSize] = useState([])
    const priceOption = [{ label: "Piece", value: "1" }, { label: "Dozen", value: "12" }]
    const [selectedPriceOption, setSelectedPriceOption] = useState({ label: "", value: "", })
    const [demoValue, setDemoValue] = useState({ label: "Not Selected", value: -1 });

    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: 'pointer',
        color: state.isFocused ? 'blue' : 'black',
    });
    var setUpObject = {
        fob: '',
        cm: '',
        washcost: '',
        printcost: '',
        embcost: '',
        quilingcost: '',
        finishingcost: '',
        localcommission: '',
        foreigncommission: '',
        specialcommission: '',
        commercialcost: '',
        profit: ''
    }
    const [initialValue, setInitialValue] = useState(setUpObject)
    const animatedComponents = makeAnimated();
    
    const handleChangeBuyer = (value) => {
        setSelectedStyle({ label: "", value: "" });
        setSelectedSize({ label: "", value: "" });
        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeasonOption(res.data.res));
    };

    const loadStyleOptions = (val) => {
        //debugger
        return instance
            .post(`Common/getStyleBuyerSeason/${
                encodeURIComponent(selectedBuyer.value)}/${
                  encodeURIComponent(val)}`)
            .then((res) => setStyleOption(res.data.res));
    };

    useEffect(() => {
        loadBuyerOptions();
        getYear();
    }, [])

    const loadBuyerOptions = () => {
        return instance
            .post("Common/GetDropDownBuyer")
            .then((res) => setBuyerOption(res.data.res));
    };

    const loadColorOptions = (val) => {
        instance
            .post(`Common/getColorStyleBuyerSeason/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(selectedSeason.value)}/${
                        encodeURIComponent(val)}`)
            .then((res) => setColorOption(res.data.res));

    }

    const loadSizeOptions = (val) => {
        instance
            .post(`Common/getSizeColorStyleBuyerSeason/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(selectedSeason.value)}/${
                        encodeURIComponent(selectedStyle.value)}/${
                            encodeURIComponent(val)}`)
            .then((res) => {
                //var arr = [];
                //arr = filterSizeOption(res.data.res);
                setSizeOption(res.data.res);
            });
    }
    const checkAllRequiredValue = () => {
        debugger;
        if (selectedYear.label && selectedBuyer.label && selectedSeason.label && selectedColor.label && selectedSize.length >= 1 && selectedPriceOption.label && parseInt(initialValue.fob) && parseInt(initialValue.washcost) && parseInt(initialValue.localcommission) && parseInt(initialValue.cm) && parseInt(initialValue.printcost) && parseInt(initialValue.foreigncommission) && parseInt(initialValue.embcost) && parseInt(initialValue.specialcommission) && parseInt(initialValue.quilingcost) && parseInt(initialValue.profit) && parseInt(initialValue.finishingcost) && parseInt(initialValue.commercialcost)) {
            setDetailShow(true);
            return true;

        } else {
            toast.error("Please select all required fields...!!!!");
            return false;
        }
    }

    const gridDatapush = (idx, element) => {
        //debugger;
        var arr = []
        if (parseInt(selectedPriceOption.value) === 12) {
            //debugger;
            arr.push({
                id: idx,
                year: selectedYear.label,
                buyer: selectedBuyer.label,
                buyerId: selectedBuyer.value,
                season: selectedSeason.label,
                seasonId: selectedSeason.value,
                color: selectedColor.label,
                colorId: selectedColor.value,
                size: element.label,
                sizeId: element.value,
                style: selectedStyle.label,
                styleId: selectedStyle.value,
                priceIn: 'Piece',
                fob: (initialValue.fob / 12).toFixed(4),
                washcost: (initialValue.washcost / 12).toFixed(4),
                localcommission: (initialValue.localcommission / 12).toFixed(4),
                cm: (initialValue.cm / 12).toFixed(4),
                printcost: (initialValue.printcost / 12).toFixed(4),
                foreigncommission: (initialValue.foreigncommission / 12).toFixed(4),
                embcost: (initialValue.embcost / 12).toFixed(4),
                specialcommission: (initialValue.specialcommission / 12).toFixed(4),
                quilingcost: (initialValue.quilingcost / 12).toFixed(4),
                profit: (initialValue.profit / 12).toFixed(4),
                finishingcost: (initialValue.finishingcost / 12).toFixed(4),
                commercialcost: (initialValue.commercialcost / 12).toFixed(4)
            })

        } else {
            arr.push({
                id: idx,
                year: selectedYear.label,
                buyer: selectedBuyer.label,
                buyerId: selectedBuyer.value,
                season: selectedSeason.label,
                seasonId: selectedSeason.value,
                color: selectedColor.label,
                colorId: selectedColor.value,
                size: element.label,
                sizeId: element.value,
                style: selectedStyle.label,
                styleId: selectedStyle.value,
                priceIn: 'Piece',
                fob: initialValue.fob,
                washcost: initialValue.washcost,
                localcommission: initialValue.localcommission,
                cm: initialValue.cm,
                printcost: initialValue.printcost,
                foreigncommission: initialValue.foreigncommission,
                embcost: initialValue.embcost,
                specialcommission: initialValue.specialcommission,
                quilingcost: initialValue.quilingcost,
                profit: initialValue.profit,
                finishingcost: initialValue.finishingcost,
                commercialcost: initialValue.commercialcost
            })
        }
        //debugger
        return arr;
    }
    const clickHandler = (e) => {
        //debugger;
        const arr = dataGrid.length > 0 ? [...dataGrid] : [];

        const len = arr.length;
        const result = checkAllRequiredValue();
        if (result) {
            selectedSize.forEach((element, idx) => {
                arr.push(...gridDatapush(idx, element));
                // setDetailShow(true);
            })
        }

        let pp = arr.filter((ele, ind) => ind === arr.findIndex(elem => elem.year === ele.year && elem.buyer === ele.buyer && elem.season === ele.season && elem.color === ele.color && elem.size === ele.size))
        setDataGrid(dataGrid => ([...pp]));
    }
    const postDetials = async (element, mid) => {
        if (mid > 0) {
            await instance
                .post(`ProductionAccounts/CreateUpdateDetails`, JSON.stringify({
                    mid: mid,
                    fob: element.fob,
                    washcost: element.washcost,
                    localcom: element.localcommission,
                    cm: element.cm,
                    printcost: element.printcost,
                    foreigncom: element.foreigncommission,
                    embcost: element.embcost,
                    specialcom: element.specialcommission,
                    quilingcost: element.quilingcost,
                    profit: element.profit,
                    finishingcost: element.finishingcost,
                    commercialcost: element.commercialcost,
                    active: 1,
                    ...globalValue
                })).then((res) => {
                    // toast.success("Successfully saved... !!!")
                });
        }
    }

    const postGridData = async (e) => {
        var mid = null;
        const arr = [];
        e.preventDefault();
        var counter = 0;
        if (dataGrid.length > 0) {
            await dataGrid.forEach((element, idx) => {
                //debugger
                instance
                    .post(`ProductionAccounts/CreateUpdateMaster`, JSON.stringify({
                        year: parseInt(element.year),
                        buyerId: parseInt(element.buyerId),
                        seasonId: parseInt(element.seasonId),
                        styleId: parseInt(element.styleId),
                        colorId: parseInt(element.colorId),
                        sizeId: parseInt(element.sizeId),
                        uom: element.priceIn,
                        active: 1
                        , ...globalValue
                    }))
                    .then((res) => {
                        //debugger;
                        if (res.data.res !== 'Duplicate found' && res.data.res !== null && res.data.res !== undefined && parseInt(res.data.res) > 0) {
                            postDetials(element, parseInt(res.data.res));
                            arr.push({
                                error: 'Successfully Saved ' + element.year + "/" + element.buyer + "/" + element.season + "/" + element.style + "/" + element.color + "/" + element.size
                            })
                        } else {
                            arr.push({
                                error: 'Already exists ' + element.year + "/" + element.buyer + "/" + element.season + "/" + element.style + "/" + element.color + "/" + element.size
                            })
                        }
                        console.log(...arr)
                        // setErrorList(...errorList, ...arr)

                        counter = counter + 1;
                        if (dataGrid.length === counter) {
                            debugger;
                            var blob = new Blob(
                                arr.map((v) => {
                                    return [v.error] + "\n";
                                }),
                                { type: "text/plain" }
                            );
                            var url = window.URL.createObjectURL(blob);
                            var a = document.createElement("a");
                            a.href = url;
                            a.download =
                                "CheckList-" +
                                moment(Date.now()).format("DD-MM-yyyy h:mm:ss") +
                                ".txt";
                            a.click();
                        }
                    })
            });
        } else {
            toast.error("Add Data To List Before Submit ...!!")
        }
    }

    function resetForm3(e) {
        reset({
            fob: '',
            cm: '',
            washcost: '',
            printcost: '',
            embcost: '',
            quilingcost: '',
            finishingcost: '',
            localcommission: '',
            foreigncommission: '',
            specialcommission: '',
            commercialcost: '',
            profit: ''
        });
    };
    function resetForm2(e) {
        e.preventDefault();
        setSizeOption([]);
        setSelectedStyle([]);
        setStyleOption([]);
        setSelectedBuyer([]);
        setselectedSeason([]);
        setSeasonOption([]);
        setSelectedColor([]);
        setColorOption([]);
        setSelectedSize([]);
        setSelectedYear([]);
        setSelectedPriceOption([]);
        getYear();
        setDataGrid([]);
        setDetailShow(false);
        reset({
            fob: '',
            cm: '',
            washcost: '',
            printcost: '',
            embcost: '',
            quilingcost: '',
            finishingcost: '',
            localcommission: '',
            foreigncommission: '',
            specialcommission: '',
            commercialcost: '',
            profit: ''
        });
    }

    const columnsize = [
        { title: "Id", field: "id", hidden: true },
        { title: "Year", field: "year" },
        { title: "Buyer", field: "buyer", wrap: true, grow: 3 },
        { title: "Season", field: "season", wrap: true, grow: 3 },
        { title: "Color", field: "color", wrap: true, grow: 3 },
        { title: "Size", field: "size", wrap: true, grow: 3 },
        { title: "Style", field: "style", wrap: true, grow: 3 },
        { title: "Price in", field: "priceIn" },
        { title: "FOB", field: "fob" },
        { title: "Wash Cost", field: "washcost" },
        { title: "Local Commission", field: "localcommission" },
        { title: "CM", field: "cm" },
        { title: "Print Cost", field: "printcost" },
        { title: "Foreign Commission", field: "foreigncommission" },
        { title: "Emb Cost", field: "embcost" },
        { title: "Special Commission", field: "specialcommission" },
        { title: "Quiling Cost", field: "quilingcost" },
        { title: "Profit", field: "profit" },
        { title: "Finishing Cost", field: "finishingcost" },
        { title: "Commercial Cost", field: "commercialcost" },
    ];

    const actions = [
        {
            icon: () => <Delete />,
            tooltip: "Delete Entry",
            onClick: (event, rowData) => {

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
                                    onClick={(e) => {
                                        //debugger;
                                        // deleteDataGrid(rowData.tableData.id);
                                        const dataDelete = [...dataGrid];
                                        const index = rowData.tableData.id;
                                        dataDelete.splice(index, 1);
                                        setDataGrid(dataDelete);
                                        onClose();
                                        toast.success("SuccessFully Deleted");
                                    }}
                                >
                                    Yes, Delete it!
                                </button>

                            </div>
                        );
                    },
                });
            },
        },
    ];
    const resetForm = (e) => {
        e.preventDefault();
        setSelectedBuyer({ label: "", value: "" });
        setSelectedStyle({ label: "", value: "" });
        setSelectedSize({ label: "", value: "" });
        setSelectedColor({ label: "", value: "" });
        setSelectedPriceOption({ label: "", value: "" });
        getYear();
        setInitialValue("");
        setselectedSeason({ label: "", value: "" });
        reset({ buyer: null, fromdate: null, closedate: null });

    };

    return (
        <>
            <ToastLoad />
            <div id="accordion">
                <div className="card">
                    <div>
                        <div className="card-body">
                            <div style={{ background: "rgb(117 175 216)", paddingTop: "10px" }} className="form-row">
                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Year :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="year"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            classNamePrefix="select"
                                                            cacheOptions
                                                            defaultOptions
                                                            styles={{
                                                                // Fixes the overlapping problem of the component
                                                                menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                            }}
                                                            getOptionLabel={(e) => e.label}
                                                            getOptionValue={(e) => e.value}
                                                            options={year ? year : []}
                                                            onChange={(val) =>
                                                                onChange(
                                                                    (val.value, val.label),
                                                                    setSelectedYear(
                                                                        {
                                                                            label: val.label,
                                                                            value: val.value,
                                                                        },

                                                                    ),
                                                                )
                                                            }
                                                            value={{
                                                                label: selectedYear.label,
                                                                value: selectedYear.value,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Buyer :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="buyer"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            options={buyerOption}
                                                            onChange={(e) => {
                                                                onChange(e.label);
                                                                handleChangeBuyer(e.value);
                                                                // reset({season=""});
                                                                setSelectedBuyer({
                                                                    label: e.label,
                                                                    value: e.value,
                                                                });
                                                                setSelectedPriceOption({ label: '', value: '', });
                                                                setselectedSeason([]);
                                                                setSelectedColor([]);
                                                                setSelectedStyle([]);
                                                                setSelectedSize([]);
                                                                setSeasonOption([]);
                                                                setStyleOption([]);
                                                                setSizeOption([]);
                                                                setColorOption([]);

                                                            }}
                                                            value={{

                                                                value: selectedBuyer.value,
                                                                label: selectedBuyer.label,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Season :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="season"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            classNamePrefix="select"
                                                            cacheOptions
                                                            defaultOptions
                                                            styles={{
                                                                // Fixes the overlapping problem of the component
                                                                menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                            }}
                                                            getOptionLabel={(e) => e.label}
                                                            getOptionValue={(e) => e.value}
                                                            options={seasonOption ? seasonOption : []}
                                                            onChange={(val) =>
                                                                onChange(
                                                                    (val.value, val.label),
                                                                    setselectedSeason(
                                                                        {
                                                                            label: val.label,
                                                                            value: val.value,
                                                                        },

                                                                    ),
                                                                    setSelectedPriceOption({ label: '', value: '', }),
                                                                    setSelectedStyle({ label: "", value: "" }),
                                                                    setSelectedColor([]),
                                                                    setSelectedSize([]),
                                                                    setStyleOption([]),
                                                                    loadStyleOptions(val.value),
                                                                    setSizeOption([]),
                                                                    setColorOption([]),
                                                                )
                                                            }
                                                            value={{
                                                                label: selectedSeason.label,
                                                                value: selectedSeason.value,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Style :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="style"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            classNamePrefix="select"
                                                            cacheOptions
                                                            defaultOptions
                                                            styles={{
                                                                // Fixes the overlapping problem of the component
                                                                menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                            }}
                                                            getOptionLabel={(e) => e.label}
                                                            getOptionValue={(e) => e.value}
                                                            options={styleOption ? styleOption : []}
                                                            onChange={(val) =>
                                                                onChange(
                                                                    (val.value, val.label),
                                                                    setSelectedStyle(
                                                                        {
                                                                            label: val.label,
                                                                            value: val.value,
                                                                        }),
                                                                    setSelectedColor([]),
                                                                    setSelectedPriceOption({ label: '', value: '', }),
                                                                    setSelectedSize([]),
                                                                    loadColorOptions(val.value),
                                                                    setSizeOption([]),
                                                                    setColorOption([]),
                                                                )
                                                            }
                                                            value={{
                                                                label: selectedStyle.label,
                                                                value: selectedStyle.value,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Color :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="color"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            classNamePrefix="select"
                                                            cacheOptions
                                                            defaultOptions
                                                            styles={{
                                                                // Fixes the overlapping problem of the component
                                                                menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                            }}
                                                            getOptionLabel={(e) => e.label}
                                                            getOptionValue={(e) => e.value}
                                                            options={colorOption ? colorOption : []}
                                                            onChange={(val) =>
                                                                onChange(
                                                                    (val.value, val.label),
                                                                    setSelectedColor(
                                                                        {
                                                                            label: val.label,
                                                                            value: val.value,
                                                                        },

                                                                    ),
                                                                    setSelectedSize([]),
                                                                    loadSizeOptions(val.value),
                                                                    setSelectedPriceOption({ label: '', value: '', }),
                                                                )
                                                            }
                                                            value={{
                                                                label: selectedColor.label,
                                                                value: selectedColor.value,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>


                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Size :</label>
                                            <div className="col-md-7">
                                                <Controller
                                                    control={control}
                                                    name="size"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            isMulti
                                                            isClearable
                                                            className="basic-multi-select"
                                                            classNamePrefix="select"
                                                            options={sizeOption ? sizeOption : []}
                                                            value={selectedSize}
                                                            components={animatedComponents}
                                                            styles={{ clearIndicator: ClearIndicatorStyles }}
                                                            onChange={(e) => {
                                                                if (e) {
                                                                    setSelectedSize(e);
                                                                } else {
                                                                    setSelectedSize([])
                                                                }
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group col-md-3">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4  control-label required">Price in :</label>
                                            <div className="col-md-7 ">
                                                <Controller
                                                    control={control}
                                                    name="priceOption"
                                                    render={({ onChange, value, label, name, ref }) => (
                                                        <Select
                                                            options={priceOption ? priceOption : []}
                                                            onChange={(e) => {
                                                                onChange(e.label);
                                                                setSelectedPriceOption({
                                                                    label: e.label,
                                                                    value: e.value,
                                                                });
                                                            }}
                                                            value={{
                                                                value: selectedPriceOption.value,
                                                                label: selectedPriceOption.label,
                                                            }}
                                                        />
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <form>
                                <div className='form-row' style={{ background: "rgb(96,102,148,62%)", paddingTop: "10px" }} >
                                    <div className="form-row col-md-12">
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5 control-label required">
                                                        FOB:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="fob"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.fob}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="fob"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Print Cost:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="printcost"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.printcost}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="printcost"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="form-group col-md-3">
                                            <div className="row form-group">
                                                <label className="col-md-5  control-label required">
                                                    Finishing Cost:
                                                </label>
                                                <div className="col-md-6">
                                                    <input
                                                        type="number"
                                                        style={inputStyle}
                                                        name="finishingcost"
                                                        min="0"
                                                        step="0.01"
                                                        defaultValue={initialValue.finishingcost}

                                                        ref={register({ required: true })}
                                                        onChange={(e) => {
                                                            setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                        }}
                                                    // readOnly
                                                    />
                                                    <span style={{ color: "hotpink" }}>
                                                        <ErrorMessage
                                                            errors={errors}
                                                            name="finishingcost"
                                                            message="This is required"
                                                        />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Special Commission:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="specialcommission"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.specialcommission}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="specialcommission"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-row col-md-12">
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        CM:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="cm"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.cm}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="cm"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Emb Cost:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="embcost"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.embcost}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="embcost"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Local Commission:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="localcommission"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.localcommission}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="localcommission"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>

                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5 control-label required">
                                                        Commercial Cost:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="commercialcost"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.commercialcost}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="commercialcost"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-row col-md-12">
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Wash Cost:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="washcost"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.washcost}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="washcost"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Quiling Cost:
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="number"
                                                            style={inputStyle}
                                                            name="quilingcost"
                                                            min="0"
                                                            step="0.01"
                                                            defaultValue={initialValue.quilingcost}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="quilingcost"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="form-horizontal">
                                                    <div className="row form-group">
                                                        <label className="col-md-5  control-label required">
                                                            Foreign Commission:
                                                        </label>
                                                        <div className="col-md-6">
                                                            <input
                                                                type="number"
                                                                style={inputStyle}
                                                                name="foreigncommission"
                                                                min="0"
                                                                step="0.01"
                                                                defaultValue={initialValue.foreigncommission}
                                                                ref={register({ required: true })}
                                                                onChange={(e) => {
                                                                    setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                                }}
                                                            />
                                                            <span style={{ color: "hotpink" }}>
                                                                <ErrorMessage
                                                                    errors={errors}
                                                                    name="foreigncommission"
                                                                    message="This is required"
                                                                />
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-group col-md-3">
                                            <div className="form-horizontal">
                                                <div className="row form-group">
                                                    <label className="col-md-5  control-label required">
                                                        Profit :
                                                    </label>
                                                    <div className="col-md-6">
                                                        <input
                                                            type="text"
                                                            style={inputStyle}
                                                            name="profit"
                                                            id="profit"
                                                            defaultValue={initialValue.profit}
                                                            ref={register({ required: true })}
                                                            onChange={(e) => {
                                                                setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                                            }}
                                                        // readOnly
                                                        />
                                                        <span style={{ color: "hotpink" }}>
                                                            <ErrorMessage
                                                                errors={errors}
                                                                name="profit"
                                                                message="This is required"
                                                            />
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>


                    <div className="form-group col-md-12">
                        <div className="row">
                            <div className="col-lg-3">
                            </div>
                            <div className="col-lg-12">
                                <ul className="list-inline mb-1  pull-right">
                                    <li className="list-inline-item">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            onClick={clickHandler}
                                            data-toggle="tooltip"
                                            data-placement="top"
                                            title="find"
                                        >
                                            <i className="fa fa-hdd-o"></i>
                                            Add To List
                                        </button>

                                    </li>
                                    <li className="list-inline-item">
                                        <button

                                            type="reset"
                                            onClick={resetForm2}
                                            className="btn btn-danger"
                                            data-toggle="tooltip"
                                            data-placement="Reset"
                                            title="Reset"
                                        >
                                            <i className="fa fa-repeat"> </i> Reset
                                        </button>
                                    </li>
                                    <li className="list-inline-item">
                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {detailShow === true && (
                <div className="row form-group">
                    <div className="col-lg-12">
                        <MaterialTable
                            data={dataGrid}
                            columns={columnsize}
                            actions={actions}
                            title="B Wise FOB CM Entry Details"
                            icons={tableIcons}
                            isClearable
                            options={{
                                paging: false,
                                headerStyle: {
                                    position: "sticky",
                                    top: "0",
                                    backgroundColor: "#066791",
                                    color: "#fff",
                                    fontSize: "10px",
                                },

                                actionsColumnIndex: -1,
                                addRowPosition: "first",
                            }}
                        />
                    </div>
                    <div className="col-lg-12" style={{ marginTop: "3em" }}>
                        <div className="pull-right" style={{ marginRight: "1.5em" }}>
                            <Button
                                className="btn btn-primary"
                                onClick={postGridData}
                            > <i className="fa fa-floppy-o "></i>
                                Submit
                            </Button>
                            {/* <Button
                                className="btn btn-danger"
                            //onClick={handleDialogClose}
                            >
                                Cancel
                            </Button> */}
                        </div>
                    </div>
                </div>

            )}
        </>
    )

}
export default BWiseFob;