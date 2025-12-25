import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";

function GatePassReturnList() {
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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [returnDates, setReturnDates] = useState(null);

  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);
  const [gatePassOption, setGatePassOption] = useState([]);
  const [selectedGatePass, setSelectedGatePass] = useState({
    label: "",
    value: "",
  });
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

  const AddNew = () => {
    history.push("/central-gate-pass-return-create");
  };

  useEffect(() => {
    loadGatePass();
    GetUserDeletepermission();
  }, []);

  useEffect(() => {
    getGridList();
  }, [page]);

  const loadGatePass = (value) => {
    var vValue = value || "0";
    instance
      .post(
        `stock_balance_declaration/Get_Leftover_GatePass_List_top/${encodeURIComponent(
          vValue
        )}`
      )
      .then((res) => {
        setGatePassOption(res.data.res);
      });
  };

  const GetUserDeletepermission = async () => {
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
    setReturnDates("");
    getGridListReset();
    setData([]);
    setSelectedGatePass({
      label: "",
      value: "",
    });
  };

  const getGridList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = returnDates || "0";
    var param2 = selectedGatePass.label || "0";

    await instance
      .post(
        "stock_balance_declaration/get_CentralGatePassReturn/?param1=" +
          param1 +
          "&param2=" +
          param2,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const getGridListReset = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    var param1 = "0";
    var param2 = "0";

    await instance
      .post(
        "stock_balance_declaration/get_CentralGatePassReturn/?param1=" +
          param1 +
          "&param2=" +
          param2,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const handleEdit = (id) => {
    var url = window.location.href.split("#")[0];

    window.open(
      url + "#/central-gate-pass-return-stock-entry/" + id,
      "_blank",
      "noopener,noreferrer"
    );
  };

  var columns = [
    {
      name: "gate pass no",
      selector: "gatepassno",
      wrap: true,
    },
    {
      name: "ho gate pass no",
      selector: "hogatepassno",
      wrap: true,
    },
    {
      name: "total qty",
      selector: "totalqty",
      wrap: true,
    },
    {
      name: "uom",
      selector: "uomname",
      wrap: true,
    },
    {
      name: "return date",
      selector: "returndate",
      wrap: true,
    },
    {
      name: "gate pass type",
      selector: "gatepasstype",
      wrap: true,
    },
    {
      name: "return by",
      selector: "returnby",
      wrap: true,
    },
    {
      name: "ACTION",
      center: true,
      wrap: true,
      selector: (row) => (
        //render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {/* <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => handleEdit(row.id)}
              type="button"
              style={{
                height: "26px",
                fontSize: "10px",
                fontWeight: "bold",
                color: "blue",
                borderRadius: "2px",
              }}
            >
              stock entry
            </button> */}
            {isdeletePermit === true ? (
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleDelete(row)}
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            ) : (
              <button
                disabled="true"
                className="btn btn-outline-danger btn-sm"
                type="button"
              >
                <i className="fa fa-trash"></i>
              </button>
            )}
          </li>
        </ul>
      ),
      // grow: 3,
    },
  ];

  const handleDelete = (row) => {
    debugger;
    var finaldata = {};
    var vArray = [];

    var finaldata = {
      id: row.id,
      gatepassno: row.gatepassno,
      totalqty: row.totalqty,
      ...globalValue,
    };
    vArray.push(finaldata);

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
                    "stock_balance_declaration/DeleteCentralGatePassReturn",
                    JSON.stringify(vArray)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) > 0) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList();
                      }, 200);
                    } else {
                      toast.error(
                        "Gatepass already received. You Cannot delete it"
                      );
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
                    <label className="control-label">Return Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="dates"
                      id="dates"
                      value={returnDates}
                      onChange={(e) => {
                        setReturnDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Gate Pass:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={gatePassOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedGatePass({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadGatePass(e);
                            }
                          }}
                          value={{
                            value: selectedGatePass.value,
                            label: selectedGatePass.label,
                          }}
                        />
                      )}
                      name="gatepass"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={() => {
                        setData([]);
                        getGridList();
                      }}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-search"> </i>
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger ml-3"
                      onClick={resetForm}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-repeat"> </i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="col-md-3">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        {data.items ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Solid Packing List"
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
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>
    </>
  );
}
export default GatePassReturnList;
