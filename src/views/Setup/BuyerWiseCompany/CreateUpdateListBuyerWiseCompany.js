import React from 'react'
import { Fragment } from 'react'
import ToastLoad from 'src/reusable/ToastLoad'
import { useForm, Controller } from "react-hook-form";
import Select from 'react-select'
import instance from "src/axios/axiosHeader";
import { useState, useEffect, useContext } from 'react';
import GlobalValue from "src/GlobalValue";
import { Paper } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { toast } from "react-toastify";

function CreateUpdateListBuyerWiseCompany() {
    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });

    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [buyer, setBuyer] = useState([]);
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
    };

    useEffect(() => {
        loadBuyerOptions();
    }, []);

    const [IsShow, setIsShow] = useState(false);

    const globalValue = useContext(GlobalValue);
    const [data, setData] = useState([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" }])

    const loadBuyerOptions = () => {
        return instance.post("Common/GetDropDownBuyer").then((res) => setBuyer(res.data.res));
    };
    const loadData = (id) => {
        return instance.post(`BuyerWiseCompany/GetById/${id}`).then((res) => {
            res.data.res.forEach(element => {
                if (element.active) {
                    element.tableData = { checked: true }
                }

            });
            setData(res.data.res);
            console.log(res.data.res);
            setIsShow(true);
        });
    };

    const resetForm = () => {
        setData([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" },])
        setIsShow(false);
    };
    const resetButton = () => {
        setData([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" },])
        setSelectedBuyer({ label: "", value: "" })
        setIsShow(false);
    };

    var column = [
        { title: "Id", field: "id", hidden: true },
        { title: "Active", field: "active", width: "10%", hidden: true, },
        { title: "buyerId", field: "companyId", hidden: true },
        { title: "CompanyId", field: "buyerId", hidden: true },
        { title: "Company Name", field: "companyName" },
        { title: "Short Name", field: "shortName" },
        { title: "Is Snowtex Company", field: "isSnowtexCompany" },
    ]

    const clickHandler = () => {

        if (selectedBuyer.value) {

            loadData(selectedBuyer.value)
        } else {
            toast.error("Please Select All Required Fields..!!!");
        }
    }

    const Submit = async () => {
        var isCheckedRequired = true;
        data.forEach((element) => {
            element.id =
                element.id === "" || element.id === undefined
                    ? 0
                    : element.id;
            element.buyerid = selectedBuyer.value;
            element.compnayId =
                element.compnayId === "" || element.compnayId === undefined
                    ? 0
                    : element.compnayId;
            element.userid = globalValue.userid;
            element.adloginid = globalValue.adloginid;
            console.log(element.id)
        })

        var fdata = data;
        const pdata = []
        fdata.forEach((element, idx) => {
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
                    .post("BuyerWiseCompany/CreateUpdate", JSON.stringify(element))
                    .then((res) => {
                        if (idx === arr.length - 1) {
                            setIsShow(false);
                            resetButton();
                            toast.success("Successfully saved");
                        }
                    })
                    .catch((error) => toast.error(error));
            });
        }
    }
    return (
        <Fragment>
            <ToastLoad />
            <div className="row">
                <div className="col-md-4">
                    <div className="form-horizontal">
                        <div className="row form-group">
                            <label className="col-md-5  control-label required">Buyer :</label>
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
                                            options={buyer ? buyer : []}
                                            onChange={(val) =>
                                                onChange(
                                                    (val.value, val.label),
                                                    setSelectedBuyer({
                                                        label: val.label,
                                                        value: val.value,
                                                    },
                                                        resetForm(),
                                                    )
                                                )
                                            }
                                            value={{
                                                label: selectedBuyer.label,
                                                value: selectedBuyer.value,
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
                        title="Search">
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
                                    onClick={resetButton}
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
        </Fragment>
    )
}

export default CreateUpdateListBuyerWiseCompany
