import React, { useState, useEffect, useContext } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { confirmAlert } from "react-confirm-alert";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import tableIcons from "src/views/table_mui/TableMui";
import * as Yup from "yup";
import moment from "moment";

require("../ProductionPlanning/styles.css");

function CompanyWiseLineCapacity() {
    const history = useHistory();
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };
    const dateFormat = (fdate) => {
        var date = new Date(fdate)
        var d = date.getDate();
        var m = date.getMonth() + 1;
        var y = date.getFullYear();
        return y + '-' + (m <= 9 ? '0' + m : m) + '-' + (d <= 9 ? '0' + d : d);
    }

    const schema = Yup.object().shape({
        date: Yup.string().required("Please Select Date"),
    });
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const globalValue = useContext(GlobalValue);
    const [capacity, setCapacity] = useState([]);
    const [dateWiseCapacity, setDateWiseCapacity] = useState([]);
    const [date, setDate] = useState(null);
    const [edit, setEdit] = useState(false);
    const [searchDate, setSearchDate] = useState('')

    const handleEdit = (fdate) => {
        var dateString = dateFormat(fdate)
        setDate(dateString)
        setEdit(true)
        debugger
        loadCompanyCapacityByDate(dateString)
    }
    const [page, setPage] = useState(1);
    const handleDelete = (fdate) => {
        var dateString = dateFormat(fdate)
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
                                instance
                                    .post("ProductionPlanning/CompanyWiseCapacity/Delete", JSON.stringify({ Id: 1, date: dateString, ...globalValue }))
                                    .then((res) => {
                                        toast.success("Successfully Deleted...!!! ")
                                        loadCapacityDataList();
                                        resetButton();
                                    })
                                    .catch((err) => {
                                        resetButton();
                                    });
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

    useEffect(() => {
        debugger
        loadCapacityDataList();
    }, [page]);


    const columns = [
        { name: "ID", selector: "id", hide: 2000 },

        {
            name: "Date", selector: "date", sortable: true,
            selector: row => (row.date == null ? "" : moment(row.date).format("DD-MM-yyyy")),
            wrap: true

        },
        {
            name: "Factory Capacity", selector: "factoryCapacity", sortable: true,
            selector: (row) => (
                // row.factoryCapacity.slice(1, row.factoryCapacity.length - 1)
                row.factoryCapacity
            ),
            wrap: true, grow: 3
        },
        {
            name: "Action",
            width: "40",
            right: true,
            selector: (row) => (
                <ul className="list-inline m-0">
                    <li className="list-inline-item">
                        <button
                            className="btn btn-success btn-sm rounded-0"
                            onClick={() => handleEdit(row.date)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Edit">
                            <i className="fa fa-edit"></i>
                        </button>
                    </li>
                    <li className="list-inline-item">
                        <button
                            className="btn btn-danger btn-sm rounded-0"
                            onClick={() => handleDelete(row.date)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Delete">
                            <i className="fa fa-trash"></i>
                        </button>
                    </li>
                </ul>
            ),
            grow: 3,
        },
    ];


    const resetButton = () => {
        setDateWiseCapacity([])
        setDate(null)
        reset({ date: null });
    }


    const loadCompanyCapacityByDate = (selectedDate) => {
        setDateWiseCapacity([])
        debugger
        instance
            .post(`ProductionPlanning/CompanyWiseCapacity/GetAllByDate/${encodeURIComponent(selectedDate)}`,)
            .then((res) => {
                setDateWiseCapacity(res.data.res);
            })
            .catch((err) => {
                setDateWiseCapacity({});
            });
    }
    const handelDateChange = (e) => {
        debugger
        setDate(e.target.value)
        loadCompanyCapacityByDate(e.target.value)
    }

    const handleSearchDate = (e) => {
        setSearchDate(e.target.value)
    }

    const loadCapacityDataList = async () => {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        await instance
            .post("ProductionPlanning/CompanyWiseCapacity/GetAll", data)
            .then((res) => {
                setCapacity(res.data.res);
            })
            .catch((err) => {
                setCapacity({});
            });
    }

    const countPerPage = 15;

    const Search = (e) => {
        if (!searchDate) {
            toast.error("Please Select a Date")
            return;
        }
        debugger
        e.preventDefault();
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        instance
            .post(`ProductionPlanning/CompanyWiseCapacity/GetAll/?param1=${searchDate}`, data)
            .then((res) => {
                setCapacity(res.data.res);
            })
            .catch((err) => {
                setCapacity({});
            });
    };

    const submitData = (e) => {
        var t = 0;
        e.preventDefault()
        debugger

        dateWiseCapacity.length >= 1 && dateWiseCapacity.forEach((element, idx, arr) => {
            if ((element.lineCapacity !== 0 && element.lineCapacity !== null && element.lineCapacity !== undefined) || element.id !== null) {
                t = 1;
                instance
                    .post("ProductionPlanning/CompanyWiseCapacity/CreateUpdate", JSON.stringify({ ...element, date: date, ...globalValue }))
                    .catch((err) => {
                        console.log(err)
                    });
            }
            if (idx === arr.length - 1 && t > 0) {
                toast.success("Successfully saved");
                loadCapacityDataList();
                resetButton();
            } else if ((idx === arr.length - 1 && t === 0)) {
                toast.error("Please Add Line Capacity");
            }
        });
    };

    const companyLineCapacity = [
        { title: "id", field: "id", hidden: true },
        { title: "cid", field: "cid", hidden: true },
        { title: "SL", field: "sl" },
        { title: "Company", field: "shortName" },
        {
            title: "Line Capacity", field: "lineCapacity",
            render: (props) => {
                return (
                    <input
                        type="number"
                        defaultValue={props.lineCapacity >= 0 ? props.lineCapacity : ''}
                        min="0"
                        onInput={(e) => {
                            props.lineCapacity = e.target.value ? e.target.value : 0;
                        }}
                        placeholder="Line Capacity"
                        style={inputStyle}
                    />
                );
            },
            grow: 3
        },
    ];

    const customStyles = {
        title: {
            style: {
                fontSize: "15px",
            },
        },
        rows: {
            style: {
                minHeight: "20px",
            },
        },
        headCells: {
            style: {
                fontSize: "12px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",
            },
        },
        cells: {
            style: {
                fontSize: "13px",
            },
        },
    };


    return (
        <div>
            <ToastLoad />
            <div id="accordion">
                <div className="card-body">
                    <div className="row">
                        <div className="form-group col-md-4" style={{ backgroundColor: "#006880", paddingTop: "10px", paddingBottom: "2px", color: "White" }}>
                            <div className="row">
                                <div className="form-group col-md-10">
                                    <div className="row">
                                        <div className="col-lg-1 text-right">
                                            <label className="control-label">
                                                Date: {"  "}
                                            </label>
                                        </div>
                                        <div className="col-lg-6">
                                            <input
                                                type="date"
                                                style={inputStyle}
                                                name="date"
                                                id="date"
                                                value={date}
                                                onChange={handelDateChange}
                                                ref={register}
                                            />
                                        </div>
                                        <div className="form-group col-md-5" style={{ paddingTop: "6px" }}>
                                            {
                                                date === null && (
                                                    <b>
                                                        <i style={{ color: 'red' }}>*</i> Please Select Date
                                                    </b>
                                                )
                                            }
                                        </div>
                                    </div>

                                </div>


                            </div>

                            <MaterialTable
                                columns={companyLineCapacity}
                                data={dateWiseCapacity}
                                icons={tableIcons}
                                title="Field List"
                                options={{
                                    search: false,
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
                                    selection: false,
                                }}
                            />

                            <div className="pull-right">
                                <button
                                    className="btn btn-primary"
                                    onClick={submitData}
                                    disabled={dateWiseCapacity.length === 0 ? "true" : ""}
                                > <i className="fa fa-floppy-o "></i>
                                    Submit
                                </button>
                                <button
                                    type="reset"
                                    className="btn btn-danger"
                                    onClick={resetButton}
                                    disabled={dateWiseCapacity.length === 0 ? "true" : ""}
                                    data-toggle="tooltip"
                                    data-placement="Reset"
                                    title="Reset"
                                >
                                    <i className="fa fa-repeat"> </i> Reset
                                </button>
                            </div>
                        </div>


                        <div className="form-group col-md-8">
                            <div className="form-group col-md-12" style={{ backgroundColor: "rgb(0 232 196)", paddingTop: "10px", paddingBottom: "2px", color: "White" }}>
                                <div className="tab-content">
                                    <div className="tab-pane fade show active" id="home" style={{ marginTop: "25px" }}>

                                        <h2 className="text-center">Company Wise Line Capacity List</h2>


                                        <div className="col-md-12">
                                            <div className="col-md-6  pull-right">
                                                <div className="row">
                                                    <div className="col-lg-5 text-right">
                                                        <label className="control-label">
                                                            Date: {"  "}
                                                        </label>
                                                    </div>
                                                    <div className="col-lg-5">
                                                        <input
                                                            type="date"
                                                            style={inputStyle}
                                                            name="date"
                                                            id="date"
                                                            value={searchDate}
                                                            onChange={handleSearchDate}
                                                            ref={register}
                                                        />
                                                    </div>
                                                    <button type="button" onClick={Search} className="btn btn-info" data-toggle="tooltip" data-placement="Search" title="Search" ><i className="fa fa-search"> </i></button>
                                                </div>
                                            </div>
                                        </div>

                                        <Grid container spacing={1}>
                                            <Grid item xs={12}>
                                                <DataTable
                                                    title="Process Bulletin List"
                                                    columns={columns}
                                                    data={capacity.items}
                                                    highlightOnHover
                                                    pagination
                                                    paginationServer
                                                    paginationTotalRows={capacity.totalCount}
                                                    paginationPerPage={countPerPage}
                                                    touchScrollEnabled={true}
                                                    paginationComponentOptions={{
                                                        noRowsPerPage: true,
                                                    }}
                                                    onChangePage={(page) => setPage(page)}
                                                    customStyles={customStyles}
                                                    noHeader={true}
                                                />
                                                <br />
                                            </Grid>
                                        </Grid>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </div >
    )
}
export default CompanyWiseLineCapacity;