import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { Paper } from "@material-ui/core";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import ReportBaseURL from "src/axios/ReportUrl";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { Button, Modal } from "react-bootstrap";
import tableIcons from "src/views/table_mui/TableMui";
import { parse } from "@babel/core";
import { data } from "jquery";
import $ from "jquery";

function CutFebReqApprovalList() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();

    const AddNew = () => {
        history.push("/CuttingRoomManagement/CuttingFabricsRequisitionCreate")
    }

    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });
    const [count, setCount] = useState(0);
    const [tableData, setTableData] = useState([]);
    const [mli, setMli] = useState(null);
    const [show, setShow] = useState(false);
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [value, setValue] = React.useState(0);
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
    const [styleValue, setStyleValue] = useState(null);
    const [data, setData] = useState({});
    const [data2, setData2] = useState({});
    const [requisitionNo, setRequisitionNo] = useState('');
    const [param1, setparam1] = useState(0);
    const [comments, setComments] = useState('');

    const Reset = () => {
        debugger
        setRequisitionNo('')
        if (param1 === 0) {
            getGridList();
        }
        else
            getApproveList();
    };

    function a11yProps(index) {
        return {
            id: `full-width-tab-${index}`,
            "aria-controls": `full-width-tabpanel-${index}`,
        };
    }
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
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
        borderRadius: "0.25rem",
    };
    const getOnclickMultiFum = () => {
        getGridList()
        setparam1(0)
        setRequisitionNo('')
    }
    const getOnclickMultiFum2 = () => {
        getApproveList()
        setparam1(1)
        setRequisitionNo('')
    }

    const Search = (e) => {
        var param2 =
            requisitionNo === undefined ||
                requisitionNo === "" ||
                requisitionNo === null
                ? ''
                : requisitionNo;

        e.preventDefault();
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        debugger;
        if (!param2) {
            toast.error("Please Enter Requisition No")
            return
        }
        instance
            .post(
                `CuttingRoomMagt/MasterGrid/?param1=${param1 ? param1 : 0}+&param2=${param2}`, data
            )
            .then((res) => {
                if (param1 === 1) {
                    setData2(res.data.res)
                } else setData(res.data.res)
            })
            .catch((err) => {
                if (param1 === 1) {
                    setData2({})
                } else setData({})
            });
    };
    const handleApprove = (row) => {
        var finaldata = { id: row.id, comments: comments, ...globalValue };

        confirmAlert({
            customUI: ({ onClose }) => {
                return (
                    <div className="alert alert-success">
                        <h1>Are you sure?</h1>
                        <p>You want to Approve this record?</p>

                        <div className="row form-group">
                            <label className="col-md-auto text-dark">Remarks: </label>
                            <div className="col-md-9">
                                <textarea
                                    type="text"
                                    // style={inputStyle}
                                    name="comments"
                                    placeholder="Enter Remarks"
                                    rows="4"
                                    cols="40"
                                    id="comments"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-4"></div>
                            <div className="col-8">
                                <button className="btn btn-danger" onClick={onClose}>
                                    No
                                </button>{" "}
                                <button
                                    className="btn btn-success"
                                    onClick={() => {
                                        debugger;
                                        finaldata.comments = $("#comments").val();
                                        instance
                                            .post(
                                                "CuttingRoomMagt/RequisitionApproval",
                                                finaldata
                                            )
                                            .then((res) => getGridList())
                                            .catch((error) => console.log(error))
                                            .finally(toast.success("Approved"));
                                        onClose();
                                    }}
                                >
                                    Yes, Approve it!
                                </button>
                            </div>
                        </div>
                    </div>
                );
            },
        });
    };

    const handleReqReport = (id) => {

        var Token = localStorage.getItem("token");
        var src = ReportBaseURL + "CuttingProduction/CuttingFebricsRequisition/CuttingFebricsRequisition.aspx?";
        src = src + "tkcnfrce=" + Token + "&Id=" + id;
        //Create a dynamic iframe here and append this to div tag
        var iframe =
            '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
            src +
            '" allowfullscreen></iframe>';
        window.open(src, "_blank");
        window.focus();
    };


    const [page, setPage] = useState(1);
    const countPerPage = 15;
    const handleClose = () => setShow(false);

    useEffect(() => {
        getGridList();
    }, [page]);

    const getGridList = () => {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        setData({});
        // console.log(data)
        debugger
        instance
            .post("CuttingRoomMagt/MasterGrid/?param1=0", data)
            .then((res) => {
                setData(res.data.res);
                debugger;
            })
            .catch((err) => {
                setData({});
            });
    };

    debugger
    // const getList = async () => {
    //     var data = {
    //         skip: (page - 1) * countPerPage + 1,
    //         take: page * countPerPage,
    //     };
    //     debugger;
    //     // console.log(data)

    //     await instance
    //         .post("MasterLineInfo/LineMasterGetGrid", data)
    //         .then((res) => {
    //             debugger;
    //             setLineLayoutList(res.data.res);
    //             //  console.log(res.data.res);
    //         })
    //         .catch((err) => {
    //             setLineLayoutList({});
    //         });
    // };

    const tableShowHandler = (mli) => {
        setMli(parseInt(mli));
        setTableData([]);
        //loadTableData(mli);
        setShow(true);
    }

    const getApproveList = () => {
        var data1 = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        setData2({});
        instance
            .post(`CuttingRoomMagt/MasterGrid/?param1=${1}`, data1)
            .then((res) => {
                setData2(res.data.res);
            })
            .catch((err) => {
                setData2({});
            });
    };

    const customStyles = {
        headCells: {
            style: {
                // fontSize: "10px",
                fontSize: "10px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",
                // paddingLeft: '0 8px'
            },
        },
    };

    //asadsds
    // ---------------------------------------

    const columns = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "Requisition No", selector: "requisitionNo", sortable: true, },
        { name: "Company", selector: "company", sortable: true, },
        { name: "Floor", selector: "floor", sortable: true, },
        { name: "Department", selector: "dept", sortable: true, },
        { name: "Buyer", selector: "buyer", sortable: true, },
        { name: "Season", selector: "season", sortable: true, },
        { name: "Style", selector: "style", sortable: true, },
        { name: "Po", selector: "po", sortable: true, },
        { name: "Order QTY", selector: "orderQty", sortable: true },
        { name: "Cut QTY", selector: "cutQty", sortable: true },
        { name: "Total Cut", selector: "totalCut", sortable: true, },
        { name: "Balance", selector: "balance", sortable: true, },
        // {
        //     name: "Approved",
        //     selector: (row) =>
        //         row.isapproved === 1 ? (
        //             <button
        //                 style={{ background: "#8071ce" }}
        //                 className="btn btn-default btn-sm rounded-0"
        //                 type="button"
        //                 data-toggle="tooltip"
        //                 data-placement="top"
        //                 title="Approved"
        //             >
        //                 <i className="fa fa-check" aria-hidden="true"></i>
        //             </button>
        //         ) : (
        //             <button
        //                 className="btn btn-warning btn-sm rounded-0"
        //                 type="button"
        //                 data-toggle="tooltip"
        //                 data-placement="top"
        //                 title="Not Approved Yet"
        //             >
        //                 <i className="fa fa-times" aria-hidden="true"></i>
        //             </button>
        //         ),
        // },

        {
            name: "Action",
            center: true,
            selector: (row) => (
                // <div className="pull-right">
                <ul className="list-inline m-0">
                    <il>
                        <button
                            style={{ width: '50px' }}
                            className="btn btn-info  rounded-0"

                            onClick={() => handleReqReport(row.id)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="View"
                        >
                            <i className="fa fa-eye"></i>
                        </button>
                    </il>
                    <li className="list-inline-item">
                        <button
                            className="btn btn-success  rounded-0"
                            // style={{ fontSize: '0.75rem' }}
                            onClick={() => handleApprove(row)}
                            type="button"
                            data-toggle="tooltip"
                            data-placement="top"
                            title="Approve"
                        //disabled={row.isApproved === 0 ? false : true}
                        >
                            Approve
                        </button>
                    </li>
                </ul>
                // </div>
            ),
            grow: 3,
        },
    ];
    const columns2 = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "Requisition No", selector: "requisitionNo", sortable: true, wrap: true, grow: 3 },
        { name: "Company", selector: "company", sortable: true, wrap: true, grow: 3 },
        { name: "Floor", selector: "floor", sortable: true, wrap: true, grow: 3 },
        { name: "Department", selector: "dept", sortable: true, wrap: true, grow: 3 },
        { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
        { name: "Season", selector: "season", sortable: true, wrap: true, grow: 3 },
        { name: "Style", selector: "style", sortable: true, wrap: true, grow: 3 },
        { name: "Po", selector: "po", sortable: true, wrap: true, grow: 3 },
        { name: "Order QTY", selector: "orderQty", sortable: true },
        { name: "Cut QTY", selector: "cutQty", sortable: true },
        { name: "Total Cut", selector: "totalCut", sortable: true, },
        { name: "Balance", selector: "balance", sortable: true, },
        {
            name: "Action",
            width: "30",
            right: true,
            selector: (row) => (
                <button
                    style={{ width: '50px' }}
                    className="btn btn-info  rounded-0"

                    onClick={() => handleReqReport(row.id)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="View"
                >
                    <i className="fa fa-eye"></i>
                </button>
            )
        },
    ];

    const handleDelete = (row) => {

        debugger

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
                                    .post("CuttingRoomMagt/DeleteMaster", JSON.stringify({ ...row, ...globalValue }))
                                    .then((res) => {
                                        if (res) {
                                            debugger;
                                            toast.success("SuccessFully Deleted")
                                            getGridList()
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
            pathname: "/CuttingRoomManagement/CuttingFebricsRequisitionUpdate/" + row.id,
        });
    };

    return (
        <Fragment>
            <ToastLoad />
            <div className="GridDiv" id="GridDiv">
                <div className="row">

                    <div className="col-md-4 ">
                        <div className="row form-group">
                            <label className="col-md-5 control-label required">
                                Requisition No:
                            </label>
                            <div className="col-md-7">
                                <input
                                    type="text"
                                    name="date"
                                    style={inputStyle}

                                    value={requisitionNo}
                                    ref={register({ required: true })}
                                    onChange={(e) => {
                                        setRequisitionNo(e.target.value)
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        {" "}
                        <button
                            type="button"
                            className="btn btn-info"
                            onClick={Search}
                            data-toggle="tooltip"
                            data-placement="Search"
                            title="Search"
                        >
                            <i className="fa fa-search"> </i>
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger ml-3"
                            onClick={Reset}
                            data-toggle="tooltip"
                            data-placement="Reset"
                            title="Reset"
                        >
                            <i className="fa fa-repeat"> </i>
                        </button>
                    </div>

                </div>
                <br />
                <AppBar position="static" color="default">
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        indicatorColor="primary"
                        textColor="primary"
                        // variant="fullWidth"
                        aria-label="full width tabs example"
                    >
                        <Tab label="Pending List" {...a11yProps(0)}
                            onClick={getOnclickMultiFum}
                        />
                        <Tab
                            label="Approved List"
                            {...a11yProps(1)}
                            onClick={getOnclickMultiFum2}
                        />
                    </Tabs>
                </AppBar>
                <TabPanel
                    overflowY="hidden"
                    value={value}
                    index={0}
                    dir={theme.direction}
                >
                    <Grid overflowY="hidden" container spacing={1}>
                        <Grid item xs={12}>

                            <DataTable
                                style={{ overflow: "hidden" }}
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
                            <br />
                        </Grid>
                    </Grid>
                </TabPanel>
                <TabPanel value={value} index={1} dir={theme.direction}>
                    {/* <h5 className="mt-2">Approved List</h5> */}
                    <Grid container spacing={1}>
                        <Grid item xs={12}>

                            <DataTable
                                style={{ overflow: "hidden" }}
                                title="Process Bulletin List"
                                columns={columns2}
                                data={data2.items}
                                highlightOnHover
                                pagination
                                paginationServer
                                paginationTotalRows={data2.totalCount}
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
                </TabPanel>
            </div>
        </Fragment >
    );
}

export default CutFebReqApprovalList;
