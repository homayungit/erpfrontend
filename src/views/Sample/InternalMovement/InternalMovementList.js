import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import Grid from "@material-ui/core/Grid";

function LineList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px", // override the row height
      },
    },
    headCells: {
      style: {
        fontSize: "10px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        //paddingLeft: '0 8px',
      },
    },
  };

  const [data, setData] = useState({});
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [page, setPage] = useState(1);
  const [fromdate, setFromDate] = useState(null);
  const [reqOption, setReqOption] = useState([]);
  const [selectedReq, setSelectedReq] = useState({ label: "", value: 0 });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const countPerPage = 15;

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    getItemList();
    GetUserDeletepermission();
    loadBuyerOptions();
    loadReqOptions();
  }, [page]);

  const loadReqOptions = () => {
    debugger;
    //setSelectedReq({ label: "", value: 0 });
    //var d = date == undefined || date == "" ? 0 : date;
    instance
      .post(`InternalMovements/get_int_movement_ReqNo_List`)
      .then((res) => {
        debugger;
        setReqOption(res.data.res);
      });
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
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

  const getItemList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = fromdate ? fromdate : "0";
    var param2 = selectedReq.value ? selectedReq.value : "0";
    var param3 = selectedBuyer.value ? selectedBuyer.value : "0";

    await instance
      .post(
        "InternalMovements/internalMovementGridList/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3,
        data
      )
      .then((res) => {
        debugger;
        setData(res.data.res);
        var data1 = res.data.res;
        console.log(data1);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Requisition Date",
      selector: "requisitionDate",
      sortable: true,
    },
    {
      name: "Requisition No",
      selector: "requisitionNo",
      sortable: true,
    },
    {
      name: "Company Name",
      selector: "companyName",
      sortable: true,
    },
    {
      name: "Buyer",
      selector: "buyerName",
      sortable: true,
    },
    {
      name: "Request Qty",
      selector: "takenQty",
      sortable: true,
    },
    {
      name: "Accepted Qty",
      selector: "acceptQty",
      sortable: true,
    },

    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              {row.status === 1 && row.acceptQty !== 0 && (
                <li className="list-inline-item">
                  <button
                    className="btn btn-info btn-md rounded-0"
                    onClick={() => handleReceived(row)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Received"
                  >
                    Received
                  </button>
                </li>
              )}
              {row.status > 0 ? (
                <button
                  className="btn btn-success btn-sm rounded-0"
                  onClick={() => handleView(row)}
                  type="button"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="View"
                >
                  <i className="fa fa-eye"></i>
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-success btn-sm rounded-0"
                    onClick={() => handleEdit(row)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Edit"
                  >
                    <i className="fa fa-edit"></i>
                  </button>
                  <button
                    className="btn btn-danger btn-sm rounded-0"
                    onClick={() => handleDelete(row)}
                    type="button"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Delete"
                  >
                    <i className="fa fa-trash"></i>
                  </button>
                </>
              )}
            </li>
          </ul>
        </div>
      ),
    },
  ];

  const AddNew = () => {
    history.push("/sample/internal-movement/create");
  };
  const UpdateActiveStatus = async (id) => {
    debugger;
    await instance
      .post(
        `InternalMovements/DeleteRequistionByMasterId/${encodeURIComponent(id)}`
      )
      .then((res) => {
        debugger;
        var data = res.data.res;
      })
      .catch((error) => console.log(error));
    debugger;
  };

  const handleDelete = (row) => {
    debugger;
    var data = {};
    data.id = row.masterId;
    var finaldata = { ...data, ...globalValue };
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
                    `InternalMovements/DeleteRequistionByMasterId/${encodeURIComponent(
                      finaldata.id
                    )}`
                  )
                  .then((res) => {
                    debugger;
                    var data = res.data.res;
                    getItemList();
                  })
                  .catch((error) => console.log(error))
                  .finally(() => {
                    toast.success("Successfully Deleted");
                    onClose();
                  });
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
    debugger;
    const id = row.masterId;
    history.push({
      pathname: "/sample/internal-movement/edit/" + id,
    });
  };

  const handleView = (row) => {
    const id = row.masterId;
    history.push({
      pathname: "/sample/internal-movement/edit/" + id,
    });
  };

  const handleReceived = async (row) => {
    const id = row.masterId;
    const detail = {
      Id: row.detailId,
    };

    debugger;
    instance
      .post(`InternalMovements/update_pending_satatus`, JSON.stringify(detail))
      .then((res) => {
        toast.success("Successfully Updated!");
        setTimeout(() => history.push("/ppc/sample-disverse/list"), 2000);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        toast.error("Error submitting data.");
      });

    // history.push({
    //   pathname: "/sample/internal-movement/received/" + id,
    // });
  };

  const filterData = () => {
    // Implement your filtering logic here
    // For example, you can filter the data based on the selected date, req no, and buyer
    let filteredData = data;

    if (fromdate) {
      filteredData = filteredData.filter((item) => item.date === fromdate);
    }

    if (selectedReq.value) {
      filteredData = filteredData.filter(
        (item) => item.reqNo === selectedReq.value
      );
    }

    if (selectedBuyer.value) {
      filteredData = filteredData.filter(
        (item) => item.buyerId === selectedBuyer.value
      );
    }

    setData(filteredData);
  };

  return (
    <>
      <ToastLoad />
      <div className="col-md-2 p-0" style={{ marginTop: "-15px" }}>
        <button
          id="btnAddNew"
          className="btn btn-primary rounded"
          type="button"
          onClick={AddNew}
        >
          <i className="fa fa-plus-circle"></i> Add New
        </button>
      </div>
      <div
        className="form-row card-body p-0 m-0 pt-2 mb-2 rounded"
        style={{ backgroundColor: "#b6e2b6" }}
      >
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-lg-4 text-right">
              <label className="control-label">Date: </label>
            </div>
            <div className="col-lg-8">
              <input
                type="date"
                style={inputStyle}
                name="fromdate"
                id="fromdate"
                defaultValue={fromdate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  loadReqOptions(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Req No:</label>
            </div>
            <div className="col-md-8">
              <Controller
                render={() => (
                  <Select
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={reqOption}
                    onChange={(e) => {
                      setSelectedReq({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedBuyer({ label: "", value: 0 });
                    }}
                    value={{
                      value: selectedReq.value,
                      label: selectedReq.label,
                    }}
                  />
                )}
                name="reqNo"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-2">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Buyer:</label>
            </div>
            <div className="col-md-8">
              <Controller
                render={() => (
                  <Select
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                      }),
                    }}
                    options={buyerOption}
                    onChange={(e) => {
                      setSelectedBuyer({
                        label: e.label,
                        value: e.value,
                      });
                    }}
                    value={{
                      value: selectedBuyer.value,
                      label: selectedBuyer.label,
                    }}
                  />
                )}
                name="buyerid"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-md-6 d-flex flex-column align-items-end">
          <button
            type="button"
            className="btn btn-info rounded"
            onClick={() => {
              getItemList(
                fromdate ? fromdate : "0",
                selectedReq.value ? selectedReq.value : "0",
                selectedBuyer.value ? selectedBuyer.value : "0"
              );
            }}
            data-toggle="tooltip"
            data-placement="Find"
            title="Find"
          >
            <i className="fa fa-search"> </i>
          </button>
        </div>
      </div>
      <DataTable
        title="Process Bulletin List"
        columns={columns}
        data={data.items}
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
    </>
  );
}

export default LineList;
