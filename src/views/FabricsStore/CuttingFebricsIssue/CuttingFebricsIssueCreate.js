import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import Alert from "@material-ui/lab/Alert";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { Button } from "antd";
import { alpha } from '@material-ui/core/styles';
import { forwardRef } from "react";
import Fab from "@material-ui/core/Fab";
import AddIcon from "@material-ui/icons/Add";
import SaveAlt from '@material-ui/icons/SaveAlt';
import AddBox from '@material-ui/icons/AddBox';
import ArrowUpward from '@material-ui/icons/ArrowUpward';
import Check from '@material-ui/icons/Check';
import Clear from '@material-ui/icons/Clear';
import DeleteOutline from '@material-ui/icons/DeleteOutline';
import Edit from '@material-ui/icons/Edit';
import FilterList from '@material-ui/icons/FilterList';
import FirstPage from '@material-ui/icons/FirstPage';
import LastPage from '@material-ui/icons/LastPage';
import Remove from '@material-ui/icons/Remove';
import Search from '@material-ui/icons/Search';
import ViewColumn from '@material-ui/icons/ViewColumn';

require("./styles2.css");

function CuttingIssueCreate() {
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

    const schema = Yup.object().shape({
        id: Yup.string(),
        fromdate: Yup.string().required("Please Select"),
        closedate: Yup.string().required("Please Select"),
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

    const [iserror, setIserror] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [season, setSeason] = useState(null);
    const [selectedSeason, setSelectedSeason] = useState({ label: "", value: "" });

    const [masterId, setMasterId] = useState(null);
    const [uom, setUom] = useState({ label: "", value: "" });
    const [cutQty, setCutQty] = useState(null);
    const [totalCut, setTotalCut] = useState(null);
    const [balance, setBalance] = useState(null);

    const [styleOption, setStyleOption] = useState([])
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" })
    const [selectedDate, setSelectedDate] = useState({ label: "", value: "" })

    const globalValue = useContext(GlobalValue);
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

    const [selectedDpt, setSelectedDpt] = useState({ label: "", value: "" })
    const [selectedQty, setSelectedQty] = useState({ label: "", value: "" });

    const [company, setCompanyValue] = useState(null);
    const [selectedCompany, setSelecteCompany] = useState({
        label: "",
        value: "",
    });

    const [poOption, setpoOption] = useState();
    const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

    const [data, setData] = useState([]);
    const [floor, setFloor] = useState(null);
    const [selectedFloor, setSelecteFloor] = useState({
        label: "",
        value: "",
    });
    const [uomOption, setUomOption] = useState([]);
    const [selectedUom, setSelectedUom] = useState({ label: "", value: "" });
    const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
    const [sl, setSlNo] = useState(0)
    const [ReqOption, setReqOption] = useState([]);
    const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
    const [selectedIssueNo, setSelectedIssueNo] = useState({ label: "", value: "" });
    const [reqDate, setreqDate] = useState(null);
    const [selectedOrderQty, setSelectedOrderQty] = useState(null);
    const [reqBy, setReqBy] = useState(null);


    const getOrderQty = (val) => {
        debugger
        return instance
            .post(`Common/GetOrderQty/${
                encodeURIComponent(val)}`)
            .then((res) => {
                setSelectedQty(res.data.res[0])
            });
    };

    const loadUom = () => {
        debugger
        return instance
            .post(`Common/GetUom`)
            .then((res) => {
                debugger;
                setUomOption(res.data.res)
            });
        setSelectedUom({ label: 1, value: 'Yds' })
    }
    const loadPoOptions = (val) => {
        return instance
            .post(`Common/PObyBuyerSeasonStyle/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(selectedSeason.value)}/${
                        encodeURIComponent(val)}`)
            .then((res) => {
                debugger;
                setpoOption(res.data.res)
            });
    };

    useEffect(() => {
        loadBuyerOptions();
        //loadCompany();
        GetReqNoDropdown();
        GetDate();
        loadUom();
        loadIssueNo();
    }, [])

    const loadIssueNo = () => {
        return instance
            .post("Common/GetIssueNo")
            .then((res) => {
                //console.log(res.data.res[0])
                setSelectedIssueNo(res.data.res[0])
            });

    }
    const GetReqNoDropdown = () => {
        return instance
            .post("Common/GetRequisitionDropDown")
            .then((res) => {
                setReqOption(res.data.res)
            });
    };

    const GetDate = () => {
        return instance
            .post("Common/GetFormatedDateFromServer")
            .then((res) => {
                setSelectedDate(res.data.res[0]);
            });
    };

    const loadBuyerOptions = () => {
        return instance
            .post("Common/GetDropDownBuyer")
            .then((res) => setBuyerOption(res.data.res));
    };

    const clearMaster = () => {
        setMasterId(null)
        setreqDate('')
        setData([])
        setSelecteCompany({
            label: '',
            value: ''
        });
        setSelecteFloor({
            label: '',
            value: ''
        });
        setSelectedBuyer({
            label: '',
            value: ''
        });
        setSelectedSeason({
            label: '',
            value: ''
        });
        setSelectedStyle({
            label: '',
            value: ''
        });
        setSelectedPo({
            label: '',
            value: ''
        });
        setCutQty('');
        setTotalCut('');
        setBalance('')
    }
    const loadMasterAndDetails = (lab, val) => {
        return instance
            .post(`FabricsStore/GetCutFabReqMasterandDetails/${
                encodeURIComponent(lab)}/${
                    encodeURIComponent(val)}`)
            .then((res) => {
                var result = JSON.parse(res.data.res);
                console.log(result[0])
                setreqDate(result[0].requisitionDate)
                setData(result[0].details)
                setSelecteCompany({
                    label: result[0].Company,
                    value: result[0].CompanyId
                });
                setSelecteFloor({
                    label: result[0].FloorName,
                    value: result[0].FloorId
                });
                setSelectedBuyer({
                    label: result[0].BuyerName,
                    value: result[0].BuyerId
                });
                setSelectedSeason({
                    label: result[0].SeasonName,
                    value: result[0].SeasonId
                });
                setSelectedStyle({
                    label: result[0].StyleName,
                    value: result[0].StyleId
                });
                setSelectedPo({
                    label: result[0].PO,
                    value: 1
                });
                setCutQty(result[0].CutQty);
                setTotalCut(result[0].TotalCut);
                setBalance(result[0].Balance)
                setSelectedDpt({ label: "Cutting", value: "9" })
                setSelectedOrderQty(result[0].OrderQty)
                setReqBy(result[0].requisitionBy)
            });
    }



    const checkMasterData = () => {
        debugger
        if (selectedCompany.value && selectedFloor.value && selectedBuyer.value && selectedSeason.value && selectedStyle.value && selectedPo.label && selectedDpt.label && selectedReq.label && selectedDpt.value && cutQty && totalCut && balance) {
            return true;
        } else {
            return false;
        }
    }


    const postAllData = () => {

        if (checkMasterData()) {
            debugger
            instance.post("FabricsStore/CreateUpdateCutFabIssueMaster", JSON.stringify({
                requisitionNo: selectedReq.label,
                requisitionDate: reqDate,
                requisitionBy: reqBy,
                issueNo: selectedIssueNo.label,
                companyId: selectedCompany.value,
                floorId: selectedFloor.value,
                orderQty: selectedOrderQty,
                deptId: selectedDpt.value,
                buyerId: selectedBuyer.value,
                seasonId: selectedSeason.value,
                styleId: selectedStyle.value,
                po: selectedPo.label.toString(),
                cutQty: cutQty,
                totalCut: totalCut,
                balance: balance,
                isapproved: 0,
                ...globalValue
            }))
                .then((res) => {
                    if (res.data.res === "Duplicate found") {
                        toast.error("Duplicate Found");
                    } else {
                        setMasterId(parseInt(res.data.res));
                        toast.success(`Successfully Saved !!!`)
                    }
                })
        } else {
            toast.error("Please Select All Required Fields ..!!!");
        }
    }

    const handleRowUpdate = (newData, oldData, resolve) => {
        setErrorMessages([]);
        setIserror(false);

        if (!masterId) {
            toast.error("Please Add Master First... !!!")
            resolve();
            return;
        }
        let errorList = [];
        if (
            newData.balQty === "" ||
            newData.balQty === "undefined" ||
            newData.balQty === undefined
        ) {
            errorList.push("Please Enter Bal Qty");
        }
        if (
            newData.color === "" ||
            newData.color === "undefined" ||
            newData.color === undefined
        ) {
            errorList.push("Please Enter Color");
        }
        if (
            newData.consumption === "" ||
            newData.consumption === "undefined" ||
            newData.consumption === undefined
        ) {
            errorList.push("Please Enter Consumption");
        }

        if (
            newData.cuttingQty === "" ||
            newData.cuttingQty === "undefined" ||
            newData.cuttingQty === undefined
        ) {
            errorList.push("Please Enter Cutting Qty");
        }
        if (
            newData.description === "" ||
            newData.description === "undefined" ||
            newData.description === undefined
        ) {
            errorList.push("Please Enter Description");
        }
        if (
            newData.issueQty === "" ||
            newData.issueQty === "undefined" ||
            newData.issueQty === undefined
        ) {
            errorList.push("Please Enter Factory Issue Qty");
        }
        if (
            newData.reqQty === "" ||
            newData.reqQty === "undefined" ||
            newData.reqQty === undefined
        ) {
            errorList.push("Please Enter Factory Req QTY");
        }
        if (
            newData.uom === "" ||
            newData.uom === "undefined" ||
            newData.uom === undefined
        ) {

            newData.uom = 'Yds'
            newData.uomid = 1;
        }
        else if (newData.uom === 'Yds') {
            newData.uomid = 1;
            newData.uom = 'Yds'
        }
        else if (newData.uom === 'Mtr') {
            newData.uomid = 2;
            newData.uom = 'Mtr'
        }

        if (errorList.length < 1) {


            debugger;
            if (
                masterId === 0 ||
                masterId === undefined ||
                masterId === "undefined"
            ) {
                setErrorMessages(["Insert Master Information First"]);
                setIserror(true);
                resolve();
            } else {
                newData.mid = masterId;
                var Ddata = { ...newData, ...globalValue };
                instance
                    .post("FabricsStore/CreateUpdateCutFabIssueDetails", Ddata)
                    .then((res) => {
                        if (res.data.res === "Duplicate found") {
                            toast.error("Duplicate Found");
                        } else {
                            newData.id = parseInt(res.data.res)
                            toast.success(`Successfully Updated Details!!!`)
                            const dataUpdate = [...data];
                            const index = oldData.tableData.id;
                            dataUpdate[index] = newData;
                            setData([...dataUpdate]);
                            setErrorMessages([])
                            resolve();
                        }
                    })
                    .catch((error) => {
                        setErrorMessages(["Cannot add data. Server error!"]);
                        setIserror(true);
                        resolve();
                    });
            }
        } else {
            setErrorMessages(errorList);
            setIserror(true);
            resolve();
        }
    };

    const handleChangeBuyer = (value) => {

        debugger
        setSelectedStyle({ label: "", value: "" });
        setStyleOption(null);
        setSelectedItem({ label: "", value: "" });

        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeason(res.data.res));
        debugger
    };


    var columns = [
        { title: "mid", field: "mid", hidden: true },
        {
            title: "SL", field: "sl",
            render: rowData => rowData.tableData ? rowData.tableData.id + 1 : 1,
            editComponent: (rowData) => {
                return (
                    <input
                        type="text"
                        style={inputStyle}
                        disabled
                        value={rowData.rowData.tableData ? rowData.rowData.tableData.id + 1 : (sl + 1)}
                    //defaultValue={sl === 0 ? 1 : sl + 1}
                    />
                );
            },
        },
        {
            title: "Item",
            field: "item",

            editComponent: (props) => {
                return (
                    <input
                        type="text"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.item ? props.rowData.item : props.item
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Description",
            field: "description",
            editComponent: (props) => {
                return (
                    <input
                        type="text"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.description ? props.rowData.description : props.description
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Color",
            field: "color",
            editComponent: (props) => {
                return (
                    <input
                        type="text"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.color ? props.rowData.color : props.color
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Cutting Qty",
            field: "cuttingQty",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.cuttingQty ? props.rowData.cuttingQty : props.cuttingQty
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {

            title: "Consumption",
            field: "consumption",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        disabled
                        defaultValue={
                            props.rowData.consumption ? props.rowData.consumption : props.consumption
                        }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Req. Qty",
            field: "reqQty",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.reqQty ? props.rowData.reqQty : props.reqQty
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "UOM",
            field: "uom",
            cellStyle: {
                width: 100,
                minWidth: 100,
            },
            headerStyle: {
                width: 100,
                minWidth: 100,
            },
            editComponent: (props) => {
                return (
                    <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        options={uomOption ? uomOption : null}
                        defaultValue={{
                            value: props.rowData.uomid,
                            label: props.rowData.uomid === 2 ? "Mtr" : "Yds",
                        }}
                        isDisabled={true}
                        getOptionLabel={(option) => (option ? option.label : "")}
                        onChange={(e, value) => {
                            if (e) {
                                e.preventDefault();
                                props.onChange(
                                    e.target.value === 0 ? e.target.innerText : e.target.value
                                );
                                var Sdata = { ...props.rowData };
                                var uom = e.target.value === 0 ? e.target.innerText : e.target.value;
                                debugger
                                Sdata.uom = uom === undefined ? null : uom;

                                props.onRowDataChange(Sdata);
                            }
                            //console.clear();
                        }}
                        style={{ width: 100 }}
                        renderInput={(params) => (
                            <TextField {...params} variant="standard" size="small" />
                        )}
                    />
                );
            },
        },
        {
            title: "Roll No",
            field: "rollno",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        // defaultValue={
                        //     props.rowData.reqQty ? props.rowData.reqQty : props.reqQty
                        // }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Qty(Yds)",
            field: "qtyYds",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        // defaultValue={
                        //     props.rowData.reqQty ? props.rowData.reqQty : props.reqQty
                        // }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Issue Qty",
            field: "issueQty",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.issueQty ? props.rowData.issueQty : props.issueQty
                        }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Bal Qty",
            field: "balQty",
            editComponent: (props) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.balQty ? props.rowData.balQty : props.balQty
                        }
                        disabled
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
        {
            title: "Remarks",
            field: "remarks",
            editComponent: (props) => {
                return (
                    <input
                        type="text"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.remarks ? props.rowData.remarks : props.remarks
                        }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },
    ];

    const resetForm = (e) => {
        e.preventDefault();
        setSelectedReq({ label: "", value: "" })
        setSelectedBuyer({ label: "", value: "" });
        setSelectedStyle({ label: "", value: "" });
        setSelecteCompany({ label: "", value: "" });
        setSelecteFloor({ label: "", value: "" });
        setSelectedSeason({ label: "", value: "" });
        setSelectedStyle({ label: "", value: "" });
        setSelectedPo({ label: "", value: "" });
        setSelectedQty('');
        setCutQty('');
        setTotalCut('');
        setBalance('');
        setData([]);
        setSelectedDpt({ label: "", value: "" })
        setMasterId(null)
        setSelectedOrderQty(null)
    };

    return (
        <>
            <ToastLoad />
            <div className="card">
                <div>
                    <div className="card-body" style={{ background: "rgb(182, 226, 182)", paddingTop: "5px" }}>
                        <div className="form-row">
                            <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required"> Requisition No: </label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            control={control}
                                            name="styleId"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    classNamePrefix='select'
                                                    cacheOptions
                                                    defaultOptions
                                                    isDisabled={masterId}
                                                    styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.value}
                                                    options={ReqOption ? ReqOption : []}
                                                    onChange={(val) =>
                                                        onChange(
                                                            (val.value, val.label),
                                                            setSelectedReq({
                                                                label: val.label,
                                                                value: val.value,
                                                            }),
                                                            clearMaster(),
                                                            loadMasterAndDetails(val.label, val.value)
                                                        )
                                                    }
                                                    value={{
                                                        label: selectedReq.label,
                                                        value: selectedReq.value,
                                                    }}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Requisition Date:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                name="date"
                                                style={inputStyle}
                                                disabled
                                                value={reqDate}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Issue No:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                name="date"
                                                style={inputStyle}
                                                disabled
                                                defaultValue={selectedIssueNo.label}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Issue Date:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                name="date"
                                                style={inputStyle}
                                                disabled
                                                defaultValue={selectedDate.label}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>



                        </div>


                        <div className="form-row">
                            <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required"> Company: </label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            control={control}
                                            name="styleId"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    classNamePrefix='select'
                                                    cacheOptions
                                                    defaultOptions
                                                    styles={{

                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.value}
                                                    //options={company ? company : []}

                                                    isDisabled={true}
                                                    value={{
                                                        label: selectedCompany.label,
                                                        value: selectedCompany.value,
                                                    }}

                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>

                                </div>

                            </div>

                            <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required"> Floor: </label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            control={control}
                                            name="styleId"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    classNamePrefix='select'
                                                    cacheOptions
                                                    defaultOptions
                                                    styles={{

                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.value}
                                                    //options={floor ? floor : []}
                                                    isDisabled={true}
                                                    onChange={(val) => {



                                                        onChange(
                                                            (val.value, val.label),

                                                            setSelecteFloor({
                                                                label: val.label,
                                                                value: val.value,
                                                            }),
                                                        )
                                                    }}
                                                    value={{
                                                        label: selectedFloor.label,
                                                        value: selectedFloor.value,
                                                    }}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Department:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}
                                                defaultValue={selectedDpt.label}
                                                ref={register({ required: true })}
                                                name="department"
                                                disabled
                                            // onChange={(e) => {
                                            //     setInitialValue({ ...initialValue, [e.target.name]: e.target.value })
                                            // }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Cut QTY:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="number"
                                                style={inputStyle}
                                                name="cutQty"
                                                min="0"
                                                step="0.01"
                                                disabled
                                                value={cutQty}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    setCutQty(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="form-row">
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
                                                        //options={season}
                                                        isDisabled={true}
                                                        onChange={(e) => {
                                                            onChange(e.label);
                                                            setSelectedSeason({
                                                                label: e.label,
                                                                value: e.value,
                                                            });
                                                            setStyleOption([]);
                                                            setSelectedStyle({ label: "", value: "" });
                                                            setSelectedPo({ label: "", value: "" });
                                                            setpoOption([]);
                                                            setSelectedQty({ label: "", value: "" });
                                                        }}
                                                        value={{
                                                            value: selectedSeason.value,
                                                            label: selectedSeason.label,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required">Buyer:</label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            render={({ onChange, value }) => (
                                                <Select
                                                    styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    //options={buyerOption}
                                                    isDisabled={true}
                                                    onChange={(e) => {
                                                        onChange(e.label);
                                                        handleChangeBuyer(e.value);
                                                        // reset({season=""});
                                                        setSelectedBuyer({
                                                            label: e.label,
                                                            value: e.value,
                                                        });
                                                        setSeason([]);
                                                        setSelectedSeason({ label: "", value: "" });
                                                        setStyleOption([]);
                                                        setSelectedStyle({ label: "", value: "" });
                                                        setSelectedPo({ label: "", value: "" });
                                                        setpoOption([]);
                                                        setSelectedQty({ label: "", value: "" });
                                                    }}
                                                    value={{

                                                        value: selectedBuyer.value,
                                                        label: selectedBuyer.label,
                                                    }}
                                                // defaultValue={{

                                                //     value: selectedBuyer.value,
                                                //     label: selectedBuyer.label,
                                                // }}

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
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required">Style:</label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            control={control}
                                            name="styleId"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    cacheOptions
                                                    defaultOptions
                                                    isDisabled={true}
                                                    styles={{

                                                        menu: (provided) => ({
                                                            ...provided,
                                                            zIndex: 9999,
                                                        }),
                                                    }}
                                                    //getOptionLabel={(e) => e.label}
                                                    //getOptionValue={(e) => e.value}
                                                    //options={styleOption ? styleOption : []}
                                                    onChange={(val) =>
                                                        onChange(
                                                            (val.value, val.label),
                                                            setSelectedStyle({
                                                                label: val.label,
                                                                value: val.value,
                                                            }),
                                                            setSelectedPo({ label: "", value: "" }),
                                                            setpoOption([]),
                                                            setSelectedQty({ label: "", value: "" }),
                                                            loadPoOptions(val.value),
                                                        )
                                                    }
                                                    value={{
                                                        label: selectedStyle.label,
                                                        value: selectedStyle.value,
                                                    }}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Order QTY:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}
                                                name="orderQty"
                                                disabled
                                                defaultValue={selectedOrderQty}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Total Cut:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                disabled
                                                type="number"
                                                style={inputStyle}
                                                name="cutQty"
                                                min="0"
                                                step="0.01"
                                                value={totalCut}
                                                ref={register({ required: true })}
                                                onChange={(e) => {
                                                    setTotalCut(e.target.value)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                        </div>


                        <div className="form-row">

                            <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required">PO:</label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            control={control}
                                            name="PO"
                                            render={({ onChange, value, label, name, ref }) => (
                                                <Select
                                                    cacheOptions
                                                    defaultOptions
                                                    isDisabled={true}
                                                    styles={{

                                                        menu: (provided) => ({
                                                            ...provided,
                                                            zIndex: 9999,
                                                        }),
                                                    }}
                                                    getOptionLabel={(e) => e.label}
                                                    getOptionValue={(e) => e.label}
                                                    //options={poOption ? poOption : []}
                                                    onChange={(val) =>
                                                        onChange(
                                                            (val.value, val.label),
                                                            setSelectedPo({
                                                                label: val.label,
                                                                value: val.label,
                                                            }),
                                                            getOrderQty(val.label)
                                                        )
                                                    }
                                                    value={{
                                                        label: selectedPo ? selectedPo.label : '',
                                                        value: selectedPo ? selectedPo.label : '',
                                                    }}
                                                />
                                            )}
                                            rules={{ required: "Please Select" }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6"></div>
                            {/* <div className="col-md-3 pull-right">
                                <div className="form-group ">
                                    <div className="form-horizontal">
                                        <div className="row form-group">
                                            <label className="col-md-4 control-label required">
                                                Balance:
                                            </label>
                                            <div className="col-md-7">
                                                <input
                                                    disabled
                                                    type="number"
                                                    style={inputStyle}
                                                    name="balance"
                                                    min="0"
                                                    step="0.01"
                                                    value={balance}
                                                    ref={register({ required: true })}
                                                    onChange={(e) => {
                                                        setBalance(e.target.value)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                        </div>

                        <div className="form-row">
                            <div className="col-md-9"></div>
                            {/* <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Order QTY:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}
                                                name="orderQty"
                                                disabled
                                                defaultValue={selectedOrderQty}
                                                ref={register({ required: true })}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                        </div>


                        <div className="form-row">
                            <div className="col-lg-12">
                                <div className="pull-right">
                                    <button
                                        className="btn btn-primary"
                                        onClick={postAllData}
                                        disabled={masterId}
                                    > <i className="fa fa-floppy-o "></i>
                                        Submit
                                    </button>
                                    <button
                                        type="reset"
                                        onClick={resetForm}
                                        className="btn btn-danger"
                                        data-toggle="tooltip"
                                        data-placement="Reset"
                                        title="Reset"
                                    >
                                        <i className="fa fa-repeat"> </i> Reset
                                    </button>
                                    <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>


                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Grid container spacing={1}>
                <Grid item xs={12}>
                    <div>
                        {iserror && (
                            <Alert severity="error">
                                {errorMessages.map((msg, i) => {
                                    return <div key={i}>{msg}</div>;
                                })}
                            </Alert>
                        )}
                    </div>
                    <MaterialTable
                        columns={columns}
                        title="Process list"
                        icons={tableIcons}
                        data={data}
                        ///actions={actions}
                        icon={{
                            Export: forwardRef((props, ref) => <SaveAlt {...props} ref={ref} />),
                            Search: forwardRef((props, ref) => <Search {...props} ref={ref} />),

                            Add: forwardRef((props, ref) => (
                                false && (
                                    <Button
                                        //disabled={true}
                                        className="btn btn-success">Add</Button>
                                )
                            )),

                            Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
                            Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
                            Delete: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),

                            Edit: forwardRef((props, ref) => <Edit {...props} ref={ref} />),
                            Filter: forwardRef((props, ref) => <FilterList {...props} ref={ref} />),
                            FirstPage: forwardRef((props, ref) => <FirstPage {...props} ref={ref} />),
                            LastPage: forwardRef((props, ref) => <LastPage {...props} ref={ref} />),
                            ResetSearch: forwardRef((props, ref) => <Clear {...props} ref={ref} />),

                            SortArrow: forwardRef((props, ref) => <ArrowUpward {...props} ref={ref} />),
                            ThirdStateCheck: forwardRef((props, ref) => <Remove {...props} ref={ref} />),
                            ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />)
                        }}
                        style={{
                            whiteSpace: "pre",
                            overflowY: "auto",
                            textOverflow: "ellipsis",
                        }}
                        localization={{
                            toolbar: {
                                exportCSVName: "Export Excel",
                                exportPDFName: "Export PDF",
                            },
                        }}
                        options={{
                            exportButton: true,
                            exportAllData: true,
                            paging: false,
                            headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                fontSize: "12px",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                        }}
                        //data={data}
                        editable={{
                            onRowAdd: newData =>
                                new Promise((resolve, reject) => {
                                    toast.error("Can't Add New Element")
                                    resolve();
                                    // setTimeout(() => {
                                    //     //handleRowAdd(newData, resolve)
                                    //     resolve();
                                    // }, 10)
                                }),
                            onRowUpdate: (newData, oldData) =>
                                new Promise((resolve, reject) => {
                                    setTimeout(() => {
                                        handleRowUpdate(newData, oldData, resolve);
                                        resolve();
                                    }, 10)
                                }),
                            onRowDelete: oldData =>
                                new Promise((resolve, reject) => {
                                    toast.error("Can't Delete From Heres")
                                    resolve();
                                    // setTimeout(() => {
                                    //     c
                                    //     resolve();
                                    // }, 1000)
                                }),
                        }}
                    />

                </Grid>
                {/* <Grid item xs={3}></Grid> */}
            </Grid>

        </>
    )
}
export default CuttingIssueCreate;