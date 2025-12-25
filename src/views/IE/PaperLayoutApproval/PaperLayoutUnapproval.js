import React, { useContext, useEffect, useState } from "react";
import { Fragment } from "react";
import DataTable from "react-data-table-component";
import LoaderBar from "src/reusable/LoaderBar";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import Grid from "@material-ui/core/Grid";
import AsyncSelect from "react-select/async";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import $ from "jquery";
import ReportBaseURL from "src/axios/ReportUrl";
require("../Processbulletin/styles.css");

function PaperLayoutUnapproval() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();

  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [styleValue, setStyleValue] = useState(null);

  const Reset = () => {
    setSelectedBuyer({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    getList();
    reset({ buyerId: "" });
  };

  const Search = (e) => {
    var param1 =
      selectedBuyer.label === undefined ||
      selectedBuyer.label === "" ||
      selectedBuyer.label === null
        ? 0
        : selectedBuyer.label;
    var param2 =
      selectedStyle.label === undefined ||
      selectedStyle.label === "" ||
      selectedStyle.label === null
        ? 0
        : selectedStyle.label;
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post(
        "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
        data
      )
      .then((res) => {
        setPendingPaperList(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const handleChangeBuyer = (value) => {
    // console.log(value);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`PaperLayout/GetDropDownStyle/${
        encodeURIComponent(id)}`)
      .then((res) => setStyleValue(res.data.res));
  };
  // // ---------------------------------------

  const [pendingPaperList, setPendingPaperList] = useState({});
  const [approveMenus, setApproveMenus] = useState({});
  const [page, setPage] = useState(1);
  const [comments, setComments] = useState("");
  const countPerPage = 15;

  useEffect(() => {
    // getList();

    getGridList();
  }, [page]);

  const getList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    //debugger;
    // console.log(data)
    // var param1 =
    //   selectedBuyer.label === undefined ||
    //   selectedBuyer.label === "" ||
    //   selectedBuyer.label === null
    //     ? 0
    //     : selectedBuyer.label;
    // var param2 =
    //   selectedStyle.label === undefined ||
    //   selectedStyle.label === "" ||
    //   selectedStyle.label === null
    //     ? 0
    //     : selectedStyle.label;

    var param1 = 0;
    var param2 = 0;
    await instance
      .post(
        "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
        data
      )
      .then((res) => {
        //   debugger;
        setPendingPaperList(res.data.res);
        //  console.log(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
  };

  const getGridList = async (byr, styl) => {
    // var data = {
    //   skip: (page - 1) * countPerPage + 1,
    //   take: page * countPerPage,
    // };

    var param1 =
      byr == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : byr;
    var param2 =
      styl == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styl;

    // e.preventDefault();

    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post(
        "PaperLayout/GetApproveAll/?param1=" + param1 + "&param2=" + param2,
        data
      )
      .then((res) => {
        setPendingPaperList(res.data.res);
      })
      .catch((err) => {
        setPendingPaperList({});
      });
  };

  const customStyles = {
    headCells: {
      style: {
        // fontSize: "10px",
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
  };

  const handleViews = (row) => {
    debugger;
    const id = row.id;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MasterPaperLayout.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };
  // ---------------------------------------

  const columns = [
    {
      name: "Buyer Name",
      selector: "buyerName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Season Name",
      selector: "seasonName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Style Name",
      selector: "styleName",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Gmt.Type",
      selector: "itemName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Operation",
      selector: "operationName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Size",
      selector: "size",
      sortable: true,
      wrap: true,
    },

    {
      name: "Total Work Station",
      selector: "totalWorkstation",
      sortable: true,
      wrap: true,
    },
    {
      name: "F-SMV",
      selector: "smv",
      sortable: true,
      wrap: true,
    },
    {
      name: "Action",
      width: "40",
      center: true,
      selector: (row) => (
        // <div className="pull-right">
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info btn-sm rounded-0"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              className="btn btn-warning  rounded-0"
              // style={{ fontSize: '0.75rem' }}
              onClick={() => handleView(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              View
            </button>
          </li>
          <li className="list-inline-item">
            <button
              className="btn btn-success  rounded-0"
              // style={{ fontSize: '0.75rem' }}

              onClick={() => handleApprove(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Unapprove"
              //   disabled={row.isApproved === 0 ? false : true}
            >
              Unapprove
            </button>
          </li>
        </ul>
        // </div>
      ),
      grow: 3,
    },
  ];

  const handleApprove = (row) => {
    row.ischeck = 1;
    var finaldata = { ...row, ...globalValue };
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Unapprove this record?</p>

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
                        "PaperLayout/GetPaperLayoutMasterUnapprovalByID",
                        finaldata
                      )
                      .then((res) => getList())
                      .catch((error) => console.log(error))
                      .finally(toast.success("Unapproved"));
                    onClose();
                  }}
                >
                  Yes, Unapprove it!
                </button>
              </div>
            </div>
          </div>
        );
      },
    });
  };
  const handleView = (row) => {
    const id = row.id;
    //debugger
    history.push({
      pathname: "/ie/paperlayoutapproval/view-paperlayoutapproval/" + id,

      state: { detail: row },
    });
  };

  return (
    <Fragment>
      <ToastLoad />
      <div className="GridDiv" id="GridDiv">
        <div className="row">
          <div className="col-md-10 ">
            <div className="row">
              <div className="col-md-4">
                <div className="row form-group">
                  <label className="col-md-5  control-label">Buyer :</label>
                  <div className="col-md-7 ">
                    <Controller
                      render={({ onChange, value }) => (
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
                          }}
                          value={{
                            //how to access label here?
                            value: value,
                            label: value,
                          }}
                          defaultValue={{
                            //how to access label here?
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="row form-group">
                  <label className="col-md-5 control-label">Style:</label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleValue ? styleValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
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
              <div className="col-md-3">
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
          </div>
        </div>
        <br />

        <div className="bs-example">
          {/* <ul className="nav nav-tabs">
                        <li className="nav-item">
                            <a href="#home" className="nav-link active" data-toggle="tab">All List</a>
                        </li>
                        <li className="nav-item">
                            <a href="#profile" className="nav-link" data-toggle="tab" onClick={getApproveList}>Approved List</a>
                        </li>
                    </ul> */}
          <div className="tab-content">
            <div className="tab-pane fade show active" id="home">
              <h2 className="mt-2 mb-2">Approval List</h2>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {pendingPaperList.items ? (
                    <DataTable
                      title="Process Bulletin List"
                      fixedHeader
                      fixedHeaderScrollHeight="600px"
                      columns={columns}
                      data={pendingPaperList.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={pendingPaperList.totalCount}
                      paginationPerPage={countPerPage}
                      // touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => setPage(page)}
                      customStyles={customStyles}
                      noHeader={true}
                    />
                  ) : (
                    <LoaderBar />
                  )}
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default PaperLayoutUnapproval;
