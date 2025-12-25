import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import { useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";

function LearningCurveList() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();

    const AddNew = () => {
        history.push("/planning/create-learning-curve")
    }

    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });
    const [tableData, setTableData] = useState([]);
    const [mli, setMli] = useState(null);
    const [show, setShow] = useState(false);
    const [value, setValue] = React.useState(0);
    const [data, setData] = useState({});
    const [searchValue, setSearchValue] = useState('');



    const theme = useTheme();

    const useStyles = makeStyles((theme) => ({
        root: {
            backgroundColor: theme.palette.background.paper,
            width: "1080",
        },
    }));

    // const resetTable = () => {
    //     setTableData([]);
    // }
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
    };



    const [page, setPage] = useState(1);
    const [isdeletePermit, setIsdeletePermit] = useState(null);
    const countPerPage = 15;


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

    const getGridList = (isReset) => {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };

        var search = searchValue && !isReset ? searchValue : "0";

        instance
            .post(`Planning_unit/PP_Learning_Curves_Grid/${encodeURIComponent(search)}`, data)
            .then((res) => {
                setData(res.data.res);
            })
            .catch((err) => {
                setData({});
            });
    };


    const tableShowHandler = (mli) => {
        setMli(parseInt(mli));
        setTableData([]);
        //loadTableData(mli);
        setShow(true);
    }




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

    const columns = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "Title", selector: "title", width: '500px', sortable: true },
        { name: "Note", selector: "note", sortable: true, width: '500px', center: true },

        {
            name: "Action",
            left: true,
            center: true,
            selector: (row) => (

                <ul className="list-inline m-0">
                    <li className="list-inline-item">
                        <button className="btn btn-success btn-sm rounded-0"
                            onClick={() => handleEdit(row)}
                            //disabled={row.isapproved}
                            type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit"></i></button>
                    </li>
                    <li className="list-inline-item">
                        {isdeletePermit === true && (
                            <button className="btn btn-danger btn-sm rounded-0"
                                onClick={() => handleDelete(row)}
                                type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                        )}
                    </li>
                </ul>
            ),
            wrap: false,
            grow: 5
        },
    ];


    const handleDelete = (row) => {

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
                                    .post("Planning_unit/pp_Learning_Curves_Insert", JSON.stringify({
                                        id: row.id,
                                        title: row.title,
                                        note: row.note,
                                        active: 2,
                                        ...globalValue
                                    }))
                                    .then((res) => {
                                        if (res) {
                                            debugger;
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

    const handleEdit = (row) => {
        history.push({
            pathname: "/planning/edit-learning-curve/" + row.id,
        });
    };

    return (
        <>
            <ToastLoad />
            <div>
                <div className="col-md-12 row">
                    <button
                        id="btnAddNew"
                        className="btn btn-primary"
                        type="button"
                        onClick={AddNew}
                    >
                        <i className="fa fa-plus-circle"></i> Add New
                    </button>
                    <div className="col-md-11">
                        <ul className="list-inline m-0 float-right">
                            <li className="list-inline-item">
                                <label>Title :</label>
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
                <h2 className="mt-4 mb-2">All List</h2>
                <DataTable
                    style={{ width: "100%" }}
                    //title="Process Bulletin List"
                    columns={columns}
                    data={data.items}
                    highlightOnHover
                    pagination
                    paginationServer
                    paginationTotalRows={data.totalCount}
                    paginationPerPage={countPerPage}
                    touchScrollEnabled={true}
                    paginationComponentOptions={{
                        noRowsPerPage: true,
                    }}
                    onChangePage={(page) => setPage(page)}
                    customStyles={customStyles}
                    noHeader={true}
                />
            </div>
        </>
    );
}

export default LearningCurveList;