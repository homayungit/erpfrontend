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
import { useParams } from "react-router";
import $, { error } from "jquery";
import { Button } from "react-bootstrap";
import MaterialTable from "material-table";
import makeAnimated from 'react-select/animated';
import { Add as AddIcon, Delete } from "@material-ui/icons";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import moment from "moment-timezone";
import ErrorList from "antd/lib/form/ErrorList";
import { defaultGroupByFn } from "react-table";

require("./styles.css");


function BWiseFobUpdate() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };
    const [dataGrid, setDataGrid] = useState([]);

    const schema = Yup.object().shape({
        id: Yup.string(),
        fromdate: Yup.string().required("Please Select"),
        closedate: Yup.string().required("Please Select"),
        // todate: Yup.string().required("Please Select"),
        holiDayTypeid: Yup.object().shape({
            value: Yup.string().required("Please Select"),
        }),
        dayid: Yup.object().shape({
            label: Yup.string(),
        }),

        isproductionday: Yup.bool(),
    });
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

    const [year, setYear] = useState([]);
    const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
    const [detailShow, setDetailShow] = useState(false);

    const { Id } = useParams();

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

    var setUpObject = {
        buyerId: '',
        buyerName: '',
        cm: '',
        colorId: '',
        colorName: '',
        commercialcost: '',
        embcost: '',
        finishingcost: '',
        fob: '',
        foreigncom: '',
        id: '',
        localcom: '',
        mid: '',
        printcost: '',
        profit: '',
        quilingcost: '',
        season: '',
        seasonId: '',
        sizeId: '',
        sizeName: '',
        specialcom: '',
        styleId: '',
        styleName: '',
        uom: '',
        userid: '',
        washcost: '',
    }
    const [initialValue, setInitialValue] = useState(setUpObject)

  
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

    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: 'pointer',
        color: state.isFocused ? 'blue' : 'black',
    });

    useEffect(() => {
        GetByID();
    }, [])

    const GetByID = async () => {
        const headers = {
            "Content-Type": "application/json",
        };

        instance
            .post(`ProductionAccounts/GetDetailsByMaster/${
                encodeURIComponent(Id)}`, { headers })
            .then((res) => {
                setInitialValue(res.data.res[0]);
                console.log(initialValue)
                debugger
            })
            .catch((err) => {
                setInitialValue({});
            });
    };

    const checkAllRequiredValue = () => {
        debugger;
        if (initialValue.year && initialValue.buyerId && initialValue.seasonId && initialValue.colorName && initialValue.sizeName && initialValue.uom && parseInt(initialValue.fob) && parseInt(initialValue.washcost) && parseInt(initialValue.localcom) && parseInt(initialValue.cm) && parseInt(initialValue.printcost) && parseInt(initialValue.foreigncom) && parseInt(initialValue.embcost) && parseInt(initialValue.specialcom) && parseInt(initialValue.quilingcost) && parseInt(initialValue.profit) && parseInt(initialValue.finishingcost) && parseInt(initialValue.commercialcost)) {
            return true;
        } else {
            toast.error("Please select all required fields...!!!!");
            return false;
        }
    }


    const postDetials = async () => {
        if (checkAllRequiredValue) {
            await instance
                .post(`ProductionAccounts/CreateUpdateDetails`, JSON.stringify({
                    id: initialValue.id,
                    mid: initialValue.mid,
                    fob: initialValue.fob,
                    washcost: initialValue.washcost,
                    localcom: initialValue.localcom,
                    cm: initialValue.cm,
                    printcost: initialValue.printcost,
                    foreigncom: initialValue.foreigncom,
                    embcost: initialValue.embcost,
                    specialcom: initialValue.specialcom,
                    quilingcost: initialValue.quilingcost,
                    profit: initialValue.profit,
                    finishingcost: initialValue.finishingcost,
                    commercialcost: initialValue.commercialcost,
                    active: 1,
                    ...globalValue
                })).then((res) => {
                    toast.success("Successfully updated... !!!")
                });
        }
    }

    return (
        <>
            <ToastLoad />
            <div className="card">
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
                                                    options={[]}
                                                    isDisabled
                                                    value={{
                                                        label: initialValue.year,
                                                        value: initialValue.year,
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
                                                    isDisabled
                                                    value={{

                                                        value: initialValue.buyerName,
                                                        label: initialValue.buyerName,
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
                                                    isDisabled
                                                    value={{
                                                        label: initialValue.season,
                                                        value: initialValue.season,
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
                                                    options={[]}
                                                    isDisabled
                                                    value={{
                                                        label: initialValue.styleName,
                                                        value: initialValue.styleName,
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
                                                    isDisabled
                                                    styles={{
                                                        // Fixes the overlapping problem of the component
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.value}
                                                    options={[]}
                                                    value={{
                                                        label: initialValue.colorName,
                                                        value: initialValue.colorName,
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
                                            name="priceOption"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    options={[]}
                                                    isDisabled
                                                    value={{
                                                        value: initialValue.sizeName,
                                                        label: initialValue.sizeName,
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
                                                    options={[]}
                                                    isDisabled
                                                    value={{
                                                        value: initialValue.uom,
                                                        label: initialValue.uom,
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
                                                    //value={initialValue.fob}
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
                                                    name="specialcom"
                                                    min="0"
                                                    step="0.01"
                                                    defaultValue={initialValue.specialcom}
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
                                                    name="localcom"
                                                    min="0"
                                                    step="0.01"
                                                    defaultValue={initialValue.localcom}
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
                                                        name="foreigncom"
                                                        min="0"
                                                        step="0.01"
                                                        defaultValue={initialValue.foreigncom}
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


                    <div className="form-group col-md-12">
                        <div className="row">
                            <div className="col-lg-3">
                            </div>
                            <div className="col-lg-12">
                                <ul className="list-inline mb-1  pull-right">
                                    <li className="list-inline-item">
                                        <button type="button" onClick={postDetials} className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Update</button>

                                    </li>
                                    <li className="list-inline-item">
                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div >
            </div >
        </>
    )

}
export default BWiseFobUpdate;


