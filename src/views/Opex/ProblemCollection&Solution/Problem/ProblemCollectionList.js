import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ReportBaseURL from "src/axios/ReportUrl";

// require("./Customstyles.css");

function ProblemCollectionList() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [data, setData] = useState([]);
  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [isDisabled, setIsDisabled] = useState(false);
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  //   const [isDisplay, setIsDisplay] = useState(false);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getGridList();
    // loadBuyer();
    // handleChangeSeason(0, 0, 0);
    // handleChangeStyle(0, 0, 0, 0);
    GetUserDeletepermission();
    loadUserOptions();
  }, [page]);

  //   const GetMasterByID = async () => {
  //     instance.post(`Packing/get_packing_master_by_id/${Id}`).then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       debugger;
  //       console.log(result);

  //       if (result !== null) {
  //         setMasterId(result[0].Id);

  //         setSelectedFloor({
  //           label: result[0].FloorName,
  //           value: result[0].FloorId,
  //         });

  //       }
  //     });
  //   };

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance.post(`Common/GetDropDownUser/${
      encodeURIComponent(id)}`).then((res) => {
      var arr = [];
      var result = res.data.res;
      result.forEach((element) => {
        element.value = element.id;
        element.label = element.username;
        arr.push(element);
      });
      setUserList(arr);
    });
  };

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const resetForm = (e) => {
    setFromDates(null);
    setToDates(null);
    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    reset({ fromdate: null, todate: null });
    setData([]);
    GetUserDeletepermission();
    loadUserOptions();
    getGridList();
  };

  const getGridList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    debugger;

    var param1 = fromdates ? fromdates : 0;
    var param2 = todates ? todates : 0;
    var param3 = selectedUser.value ? selectedUser.value : 0;
    var param4 = globalValue.userid;
    debugger;
    // var param1 =
    //   selectedBuyer?.label === undefined ||
    //   selectedBuyer?.label === "" ||
    //   selectedBuyer?.label === null
    //     ? 0
    //     : selectedBuyer?.label;
    // var param2 =
    //   selectedStyle.label === undefined ||
    //   selectedStyle.label === "" ||
    //   selectedStyle.label === null
    //     ? 0
    //     : selectedStyle.label;

    // var param3 =
    //   selectedCompany?.label === undefined ||
    //   selectedCompany?.label === "" ||
    //   selectedCompany?.label === null
    //     ? 0
    //     : selectedCompany?.label;

    // console.log(data)
    //var parm = "GET_GRID_Approved";
    await instance
      .post(
        "ProblemType/Opx_Problem_Collection_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4,
        data
      )
      .then((res) => {
        debugger;
        if (res.data.res) {
          // var result = JSON.parse(res.data.res);
          setData(res.data.res);
          console.log(res.data.res);
        } else {
          setData([]);
        }
        // if (res.data.res.totalCount > 0) {
        //   setIsDisplay(true);
        // } else {
        //   setIsDisplay(false);
        // }
        console.log(data);
      })
      .catch((err) => {
        setData([]);
        // setIsDisplay(false);
      });
  };
  // const getList = async () => {
  //   var data = {
  //     skip: (page - 1) * countPerPage + 1,
  //     take: page * countPerPage,
  //   };

  //   debugger;

  //   var param1 = 0;
  //   var param2 = 0;
  //   var param3 = 0;
  //   debugger;

  //   await instance
  //     .post(
  //       "ProblemType/Opx_Problem_Collection_Grid/?param1=" +
  //         param1 +
  //         "&param2=" +
  //         param2 +
  //         "&param3=" +
  //         param3,
  //       data
  //     )
  //     .then((res) => {
  //       debugger;
  //       if (res.data.res) {
  //         // var result = JSON.parse(res.data.res);
  //         setData(res.data.res);
  //         // console.log(result);
  //       } else {
  //         setData([]);
  //       }
  //       // if (res.data.res.totalCount > 0) {
  //       //   setIsDisplay(true);
  //       // } else {
  //       //   setIsDisplay(false);
  //       // }
  //       console.log(data);
  //     })
  //     .catch((err) => {
  //       setData([]);
  //       // setIsDisplay(false);
  //     });
  // };

  var columns = [
    {
      name: "Problem No",
      selector: "problemNo",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "130px",
    },
    {
      name: "Problem Assign Date",
      selector: "problemDate",
      left: true,
      sortable: true,
      wrap: true,
      // grow: 1,
      width: "130px",
    },
    {
      name: "Problem Found Type",
      selector: "problemFoundType",
      left: true,
      sortable: true,
      wrap: true,
      grow: 1,
      // width: "100px",
    },
    {
      name: "Problem",
      selector: "problemName",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
      //width: "100px",
    },

    {
      name: "Perimeter",
      selector: "perimeter",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },
    {
      name: "Department",
      selector: "departmentName",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },

    {
      name: "Responsible Person",
      selector: "assignPerson1",
      left: true,
      sortable: true,
      wrap: true,
      grow: 2,
      //   width: "80px",
    },

    {
      name: "Expectation",
      selector: "expectation",
      sortable: true,
      wrap: true,
      grow: 3,
      // width: "100px",
    },
    // {
    //   name: "Status",
    //   selector: "Status",
    //   sortable: true,
    //   wrap: true,
    //   grow: 1,
    //   // width: "150px",
    // },
    {
      name: "Deadline",
      selector: "deadline",
      sortable: true,
      wrap: true,
      grow: 1,
      //width: "100px",
    },

    {
      name: "ACTION",
      center: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              // disabled={row.isapproved == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {isdeletePermit === true && (
              <button
                disabled={row.sendCartonStatus > 0 ? true : false}
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      grow: 2,
    },
  ];

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      ...globalValue,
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
                instance
                  .post(
                    "ProblemType/Delete_Opx_Problem_Collection_Grid",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList();
                      }, 200);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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

  const AddNew = () => {
    history.push(
      "/opex/problem_collection_and_solution/problem_collection_create"
    );
  };

  const handleEdit = (id) => {
    history.push({
      pathname:
        "/opex/problem_collection_and_solution/problem_collection_edit/" + id,
    });
  };

  const generatePackingSticker = (packingMasterId) => {
    var IsAssort = 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/PackingSticker/generatePackingSticker.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&MasterId=" +
      packingMasterId +
      "&IsAssort=" +
      IsAssort;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      // value={fromdate}
                      onChange={(e) => {
                        if (e.target.value > todates ? todates : 0) {
                          toast.error(
                            "To Date must be equal or greater than from date..!"
                          );
                          setIsDisabled(true);
                          setFromDates(e.target.value);
                        } else {
                          setFromDates(e.target.value);
                          setIsDisabled(false);
                        }
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
                      onChange={(e) => {
                        if (e.target.value < fromdates ? fromdates : 0) {
                          toast.error(
                            "To Date must be equal or greater than from date..!"
                          );
                          setIsDisabled(true);
                          setToDates(e.target.value);
                        } else {
                          setToDates(e.target.value);
                          setIsDisabled(false);
                        }
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right">
                      Responsible:
                    </label>
                  </div>

                  <div className="col-lg-7 ">
                    <Controller
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                              width: 400,
                            }),
                          }}
                          // getOptionLabel={(e) => e.username}
                          // getOptionValue={(e) => e.id}
                          options={userList ? userList : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedUser({
                                label: val.label,
                                value: val.value,
                              })
                              // setIsSubmitDisabled(false)
                            )
                          }
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadUserOptions(val);
                              //   setisView(false);
                            }
                          }}
                          value={{
                            value: selectedUser.value,
                            label: selectedUser.label,
                          }}
                        />
                      )}
                      name="user"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={() => {
                    if (fromdates !== null && todates == null) {
                      toast.error("Plese Select From Date and To Date");
                    } else if (fromdates == null && todates !== null) {
                      toast.error("Plese Select FromDate and To Date");
                    } else {
                      getGridList();
                    }
                  }}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                  disabled={isDisabled}
                >
                  <i className="fa fa-search"> </i>
                </button>

                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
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
      </div>

      <div>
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
        <ToastLoad />

        {/* {isDisplay == true && ( */}
        <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="home"
            style={{ marginTop: "25px" }}
          >
            {/* <h2 className="mt-2 mb-2">Solid Packing List</h2> */}
            {/* <Grid container spacing={1}>
              <Grid item xs={12}>
                <DataTable
                  title="Opex Problem List"
                  columns={columns}
                  data={data}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={data.totalCount}
                  paginationPerPage={countPerPage}
                  paginationComponentOptions={{
                    noRowsPerPage: true,
                  }}
                  onChangePage={(page) => setPage(page)}
                  customStyles={customStyles}
                  noHeader={true}
                />
                <br />
              </Grid>
            </Grid> */}

            <Grid overflowY="auto" container spacing={1}>
              <Grid item xs={12}>
                {data ? (
                  <DataTable
                    style={{ overflow: "auto" }}
                    title="Process Bulletin List"
                    // fixedHeader
                    // fixedHeaderScrollHeight="600px"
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
                ) : (
                  <LoaderBar />
                )}
                <br />
              </Grid>
            </Grid>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
}
export default ProblemCollectionList;
