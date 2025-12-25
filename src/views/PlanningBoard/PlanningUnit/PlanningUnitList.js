import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from 'react-select/animated';
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";

// require("./Customstyles.css");


function PlanningUnitList() {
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
    };

    const [data, setData] = useState({})
    const [isdeletePermit, setIsdeletePermit] = useState(null);
    const [searchValue, setSearchValue] = useState('');



    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
    });

    const [page, setPage] = useState(1);


    useEffect(() => {
        getGridList(false);
        GetUserDeletepermission();
    }, [page]);


    const GetUserDeletepermission = async () => {
        debugger;
        setIsdeletePermit(null);

        var url = (window.location.href).split("#")[1];

        var data = {
            id: globalValue.userid,
            menujson: url
        }
        await instance
            .post(
                "Common/get_user_delete_permission",
                JSON.stringify(data)
            )
            .then((res) => {
                if (res.data.res === "false") {
                    setIsdeletePermit(false);
                } else {
                    setIsdeletePermit(true);
                }

            })
            .catch((err) => {
                setIsdeletePermit(null);
                console.log(err)
            });

    };

    const handleEdit = (id) => {
        history.push({
            pathname: "/planning-board/PlanningUnitEdit/" + id,
        });
    };

    const countPerPage = 15;
    const getGridList = async (isReset) => {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };

        var search = searchValue && !isReset ? searchValue : "0";

        await instance
            .post(`Planning_unit/PP_Planning_unit_Grid/${encodeURIComponent(search)}`, data)
            .then((res) => {
                setData(res.data.res);
            })
            .catch((err) => {
                setData({});
            });
    };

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

    const handleDelete = (row) => {
        var finaldata = {}
        debugger
        var finaldata = {
            id: row.id, ...globalValue
        };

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


                                instance.post("Planning_unit/Pp_Planning_Units_Delete", JSON.stringify(finaldata))
                                    .then((res) => {
                                        if (res) {
                                            toast.success("SuccessFully Deleted")
                                            getGridList(true)
                                        }


                                    })
                                    .catch((error) => console.log(error))
                                    .finally()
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

    const columns = [
        // { name: "ID", selector: "id", hide: 2000 },
        { name: "Buyer", selector: "company", sortable: true, wrap: true, grow: 3 },
        { name: "Unit Name", selector: "unitname", sortable: true, wrap: true, grow: 3 },
        { name: "Planner", selector: "incharge", sortable: true, wrap: true, grow: 3 },
        { name: "Remarks", selector: "remarks", sortable: true, wrap: true, grow: 3 },
        { name: "Company", selector: "companys", sortable: true, wrap: true, grow: 3 },
        {
            name: "Action",

            left: true,
            selector: (row) => (
                <ul className="list-inline m-0">
                    <li className="list-inline-item">
                        <button className="btn btn-success btn-sm rounded-0"
                            onClick={() => handleEdit(row.id)}

                            type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit"></i>
                        </button>
                        {isdeletePermit === true && (
                            <button className="btn btn-danger btn-sm rounded-0"
                                onClick={() => handleDelete(row)}
                                type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                        )}
                    </li>
                </ul>
            ),
            grow: 3,
        },
    ];

    const AddNew = () => {
        history.push("/planning-board/PlanningUnitCreate")
    }

    return (
        <>
            <ToastLoad />
            <div>
                <div className="col-md-12 row">
                    <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew}>
                        <i className="fa fa-plus-circle"></i>   Add New
                    </button>
                    <div className="col-md-11">
                        <ul className="list-inline m-0 float-right">
                            <li className="list-inline-item">
                                <label>Unit Name:</label>
                            </li>
                            <li className="list-inline-item">
                                <input
                                    autocomplete="off"
                                    type="text"
                                    className="form-control p-4"
                                    style={inputStyle}
                                    id="search"
                                    name="Search"
                                    placeholder="Search  here...!!!"
                                    value={searchValue}
                                    onChange={(event) => {
                                        setSearchValue(event.target.value);
                                    }}
                                />
                            </li>
                            <li className="list-inline-item ">
                                <button
                                    style={{ borderRadius: "4px" }}
                                    type="button"
                                    className="btn btn-info"
                                    onClick={() => getGridList(false)}
                                    data-toggle="tooltip"
                                    data-placement="Search"
                                    title="Search"
                                >
                                    <i className="fa fa-search"></i>
                                </button>
                                <button
                                    style={{ borderRadius: "4px" }}
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() => {
                                        setSearchValue("");
                                        getGridList(true);
                                    }}
                                    data-toggle="Reset"
                                    title="Reset"
                                >
                                    <i className="fa fa-repeat"></i>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <h2 className="mt-4 mb-2">Planning Unit List</h2>
                <DataTable
                    style={{ width: "100%" }}
                    title="Process Bulletin List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    // touchScrollEnabled={true}
                    paginationComponentOptions={{
                        noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                />
            </div>
        </>
    )

}
export default PlanningUnitList;