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

function CuttingFebricsIssueList() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();

    const Reset = () => {
        setRequisitionNo('')
        if (param1 === 2) {
            getGridList();
        }
        else
            getApproveList();
    };

    const AddNew = () => {
        debugger
        history.push("/CuttingStore/CuttingFebricsIssueCreate")
    }

    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });
    const [tableData, setTableData] = useState([]);
    const [mli, setMli] = useState(null);
    const [show, setShow] = useState(false);
    const [value, setValue] = React.useState(0);
    const [data, setData] = useState({});
    const [data2, setData2] = useState({});
    const [requisitionNo, setRequisitionNo] = useState('');
    const [param1, setparam1] = useState(2);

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
    };
    const getOnclickMultiFum = () => {
        getGridList()
        setparam1(2)
        setRequisitionNo('')
    }
    const getOnclickMultiFum2 = () => {
        getApproveList()
        setparam1(1)
        setRequisitionNo('')
    }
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
                `CuttingRoomMagt/MasterGrid/?param1=${param1 ? param1 : 2}+&param2=${param2}`, data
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

        // console.log(data)
        debugger
        instance
            .post(`FabricsStore/GetMasterGrid`, data)
            .then((res) => {
                setData(res.data.res);
                debugger;
            })
            .catch((err) => {
                setData({});
            });
    };

    debugger

    const tableShowHandler = (mli) => {
        setMli(parseInt(mli));
        setTableData([]);
        setShow(true);
    }

    const getApproveList = () => {
        var data1 = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };
        debugger;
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

    const columns = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "Requisition No", selector: "requisitionNo", sortable: true, wrap: true, grow: 3 },
        { name: "Issue No", selector: "issueno", sortable: true, wrap: true, grow: 3 },
        { name: "Floor", selector: "floor", sortable: true },
        { name: "Department", selector: "dept", sortable: true },
        { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
        { name: "Season", selector: "season", sortable: true },
        { name: "Style", selector: "style", sortable: true },
        { name: "Po", selector: "po", sortable: true, wrap: true, grow: 3 },
        { name: "Order QTY", selector: "orderQty", sortable: true },
        { name: "Cut QTY", selector: "cutQty", sortable: true },
        {
            name: "Approved",
            selector: (row) =>
                row.isapproved === 1 ? (
                    <button
                        style={{ background: "#8071ce" }}
                        className="btn btn-default btn-sm rounded-0"
                        type="button"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Approved"
                    >
                        <i className="fa fa-check" aria-hidden="true"></i>
                    </button>
                ) : (
                    <button
                        className="btn btn-warning btn-sm rounded-0"
                        type="button"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Not Approved Yet"
                    >
                        <i className="fa fa-times" aria-hidden="true"></i>
                    </button>
                ),
        },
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
                        <button className="btn btn-danger btn-sm rounded-0"
                            onClick={() => handleDelete(row)}
                            type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                    </li>
                </ul>
            ),
            wrap: false,
            grow: 5
        },
    ];
    const columns2 = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "Requisition No", selector: "RequisitionNo", sortable: true, wrap: true, grow: 3 },
        { name: "Issue No", selector: "IssueNo", sortable: true, wrap: true, grow: 3 },
        { name: "Floor", selector: "floor", sortable: true },
        { name: "Department", selector: "dept", sortable: true },
        { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
        { name: "Season", selector: "season", sortable: true },
        { name: "Style", selector: "style", sortable: true },
        { name: "Po", selector: "po", sortable: true, wrap: true, grow: 3 },
        { name: "Order QTY", selector: "orderQty", sortable: true },
        { name: "Cut QTY", selector: "cutQty", sortable: true },
        {
            name: "Action",
            selector: (row) => (
                <button
                    style={{ width: '50px' }}
                    className="btn btn-info  rounded-0"

                    //onClick={() => handleReqReport(row.id)}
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
                                    .post("FabricsStore/DeleteMaster", JSON.stringify({ ...row, ...globalValue }))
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
            pathname: "/CuttingStore/CuttingFebricsIssueUpdate/" + row.id,
        });
    };

    return (
        <Fragment>
            <ToastLoad />
            <div className="GridDiv" id="GridDiv">
                <div className="row">
                    <div className="col-md-2">
                        <button
                            id="btnAddNew"
                            className="btn btn-primary"
                            type="button"
                            onClick={AddNew}
                        >
                            <i className="fa fa-plus-circle"></i> Add New
                        </button>
                    </div>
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
                        <Tab label="All List" {...a11yProps(0)}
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
                    <h5 className="mt-2 mb-2">All List</h5>
                    <Grid overflowY="hidden" container spacing={1}>
                        <Grid item xs={12}>

                            <DataTable
                                style={{ overflow: "hidden" }}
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
                            <br />
                        </Grid>
                    </Grid>
                </TabPanel>
                <TabPanel value={value} index={1} dir={theme.direction}>
                    <h5 className="mt-2">Approved List</h5>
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

export default CuttingFebricsIssueList;