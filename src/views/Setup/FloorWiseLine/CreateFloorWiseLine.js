import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useForm, Controller } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import { Paper } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from 'react-select'



function CreateTemplate() {

    const [IsShow, setIsShow] = useState(false);
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
    };
    const globalValue = useContext(GlobalValue);
    console.log(globalValue);

    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });

    var column = [
        { title: "id", field: "id", hidden: true },
        { title: "lineid", field: "lineid", hidden: true },

        { title: "Line Name", field: "linename" },
        {
            title: "Active",
            field: "active",
            width: "10%",
            hidden: true,
        },
        {
            title: "Line Serial",
            field: "lineserial",
            render: (props) => {
                return (
                    <input
                        type="decimal"
                        defaultValue={props.lineserial}
                        onChange={(e) => (props.lineserial = e.target.value)}
                        placeholder="Enter Line Serial"
                        style={inputStyle}
                    />
                );
            },
        },

    ];
    const Submit = async () => {
        console.log(`the line serial ${typeof (data.lineserial)}`)
        var isCheckedRequired = true;
        data.forEach((element) => {
            element.companyid = selectedCompany.value;
            element.floorid = selectedFloor.value;
            element.lineid =
                element.lineid === "" || element.lineid === undefined
                    ? 0
                    : element.lineid;

            element.id =
                element.id === "" || element.id === undefined
                    ? 0
                    : element.id;
            element.lineserial =
                element.lineserial === "" || element.lineserial === undefined
                    ? 0
                    : parseFloat(element.lineserial);

            element.userid = globalValue.userid;
            element.adloginid = globalValue.adloginid;
        });
        var fdata = data;
        const pdata = []
        fdata.forEach((element, idx) => {
            debugger
            if (element.tableData.checked === true || element.id > 0) {
                if (element.tableData.checked === true) {
                    element.active = 1;
                } else {
                    element.active = 0;
                }
                isCheckedRequired = false;
                pdata.push(element);
            }
        });

        if (isCheckedRequired === true) {
            alert("Please Select at lease on checkbox");
            return;

        } else {
            pdata.forEach((element, idx, arr) => {
                instance
                    .post("company-floor-lines/CreateUpdate", JSON.stringify(element))
                    .then((res) => {
                        if (idx === arr.length - 1) {
                            toast.success("Successfully saved");
                            selectedCompany.label = "";
                            selectedFloor.label = "";
                            setData(null);
                            setIsShow(false);
                        }
                    })
                    .catch((error) => toast.error(error));
            });
        }
    };

    const [company, setCompany] = useState([])
    const [selectedCompany, setSelectCompany] = useState({
        label: "",
        value: "",
    });

    const resetForm = () => {
        setSelectedFloor({
            label: "",
            value: "",
        })
        setData(null);
        setIsShow(false);
    };

    const resetForm2 = () => {
        setSelectCompany({
            label: "",
            value: "",
        })
        setSelectedFloor({
            label: "",
            value: "",
        })
        setData(null);
        setIsShow(false);
    };

    const [floor, setFloor] = useState(null);

    const [selectedFloor, setSelectedFloor] = useState({
        label: "",
        value: "",
    });

    useEffect(() => {

        loadCompany();
        loadFloor();

    }, []);

    const loadCompany = () => {
        return instance
            .post("Common/GetDropDownCompany")
            .then((res) => setCompany(res.data.res));
    };

    const loadFloor = () => {
        return instance
            .post("Common/GetDropDownFloorName")
            .then((res) => setFloor(res.data.res));
    };

    const [data, setData] = useState([]);

    const loadLines = () => {
        instance.post(`company-floor-lines/GetLinesAll/${
            encodeURIComponent(selectedCompany.value)}/${
                encodeURIComponent(selectedFloor.value)}`)
            .then((res) => {

                debugger
                res.data.res.forEach((element) => {
                    if (element.active === 1) {
                        element.tableData = { checked: true };
                    }
                });
                debugger;
                setData(res.data.res);
                setIsShow(true);
            })
            .catch((err) => {
                toast.error(err)
            });;
    }

    const clickHandler = () => {
        if (selectedFloor.value && selectedCompany.value) {
            loadLines();
        } else {
            toast.error("Please Select All Required Fields..!!!");
        }
    }


    return (
        <Fragment>
            <ToastLoad />
            <div className="row">
                <div className="col-md-4">
                    <div className="form-horizontal">
                        <div className="row form-group">
                            <label className="col-md-5  control-label required">Company :</label>
                            <div className="col-md-7 ">
                                <Controller
                                    control={control}
                                    name="buyerId"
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
                                            options={company ? company : []}
                                            onChange={(val) =>
                                                onChange(
                                                    (val.value, val.label),
                                                    setSelectCompany({
                                                        label: val.label,
                                                        value: val.value,
                                                    },
                                                        resetForm(),
                                                        setSelectedFloor([]),
                                                    )
                                                )
                                            }
                                            value={{
                                                label: selectedCompany.label,
                                                value: selectedCompany.value,
                                            }}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="form-horizontal">
                        <div className="row form-group">
                            <label className="col-md-5  control-label required">Floor :</label>
                            <div className="col-md-7 ">
                                <Controller
                                    control={control}
                                    name="buyerId"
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
                                            options={floor ? floor : []}
                                            onChange={(val) =>
                                                onChange(
                                                    (val.value, val.label),
                                                    setSelectedFloor({
                                                        label: val.label,
                                                        value: val.value,
                                                    },
                                                        setData(null),
                                                        setIsShow(false),
                                                    )
                                                )
                                            }
                                            value={{
                                                label: selectedFloor.label,
                                                value: selectedFloor.value,
                                            }}
                                        />
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <button
                        type="button"
                        className="btn btn-info"
                        onClick={clickHandler}
                        title="Search"
                    >
                        <i className="fa fa-search"></i>
                    </button>
                </div>
            </div>

            {IsShow === true && (
                <div className="row">
                    <div className="col-md-8">
                        <Paper style={{ padding: "2em", minHeight: "600px" }}>
                            {data && (
                                <MaterialTable
                                    columns={column}
                                    data={data}
                                    icons={tableIcons}
                                    title="Field List"
                                    options={{
                                        search: true,
                                        paging: false,
                                        headerStyle: {
                                            position: "sticky",
                                            top: "0",
                                            backgroundColor: "#3c8dbc",
                                            color: "#fff",
                                            fontSize: "12px",
                                        },
                                        maxBodyHeight: "500px",
                                        actionsColumnIndex: -1,
                                        addRowPosition: "first",
                                        selection: true,
                                    }}
                                />
                            )}
                        </Paper>
                        <ul className="list-inline m-0 pull-right">
                            <li className="list-inline-item">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    id="submit"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Save"
                                    onClick={Submit}
                                >
                                    <i className="fa fa-floppy-o"></i> Submit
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
                        </ul>
                    </div>
                </div>
                )}
        </Fragment >
    );
}

export default CreateTemplate;
