import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";

function WarehouseStockreceivedList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [packingDate, setPackingDate] = useState("");
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const [isDisplay, setIsDisplay] = useState(false);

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

  // useEffect(() => {
  //   loadBuyer();
  //   loadStyle(0, 0, 0);
  //   loadPo(0, 0, 0, 0);
  //   getGridList(
  //     packingDate ? packingDate : 0,
  //     selectedBuyer.value ? selectedBuyer.value : 0,
  //     selectedSeason.value ? selectedSeason.value : 0,
  //     selectedStyle.value ? selectedStyle.value : 0,
  //     selectedPo.label ? selectedPo.label : 0
  //   );
  //   GetUserDeletepermission();
  // }, [page]);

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

  const getGridList = async (sendDate, buyerId, seasonId, styleId, po) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    // var param1 = sendDate;
    // var param2 = buyerId;
    // var param3 = seasonId;
    // var param4 = styleId;
    // var param5 = po;
    // var param6 = userId;

    var param1 =
      sendDate == undefined
        ? packingDate == "" || undefined
          ? 0
          : packingDate
        : sendDate;
    var param2 =
      buyerId == undefined
        ? selectedBuyer.value == "" || undefined
          ? 0
          : selectedBuyer.value
        : buyerId;
    var param3 =
      seasonId == undefined
        ? selectedSeason.value == "" || undefined
          ? 0
          : selectedSeason.value
        : seasonId;
    var param4 =
      styleId == undefined
        ? selectedStyle.value == "" || undefined
          ? 0
          : selectedStyle.value
        : styleId;
    var param5 =
      po == undefined
        ? selectedPo.label == "" || undefined
          ? 0
          : selectedPo.label
        : po;
    var param6 = userId;

    await instance
      .post(
        "WarehouseStockReceived/Warehouse_Stock_Received_Grid/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6,
        data
      )
      .then((res) => {
        setData(res.data.res);

        if (res.data.res.totalCount > 0) {
          setIsDisplay(true);
        } else {
          setIsDisplay(false);
        }
      })
      .catch((err) => {
        setData([]);
        setIsDisplay(false);
      });
  };

  const loadBuyer = () => {
    return instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => {
        console.log("Buyer", res.data.res);
        setBuyerOption(res.data.res);
      });
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(
        `CustomInformation/GetFinWarehouseSeasonByBuyer/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : "0";
    var param3 = styleName ? styleName : "0";

    instance
      .post(
        `WarehouseStockReceived/GetDropDownStyleBySeason/${param1}/${param2}/${param3}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : "0";
    var param3 = styleId ? styleId : "0";
    var param4 = po ? po : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownPo/${param1}/${param2}/${param3}/${param4}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setPackingDate("");

    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);

    setData([]);
    setDetailData([]);

    getGridList(0, 0, 0, 0, 0);
  };

  const AddNew = () => {
    // history.push("/WarehouseStockReceived/WarehouseStockreceivedCreate");
    history.push("/Finishing/WHStockReceivedListPackWise");
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/WarehouseStockReceived/WarehouseStockreceivedEdit/" + id,
    });
  };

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
                    "WarehouseStockReceived/DeleteMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(0, 0, 0, 0, 0);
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

  var columns = [
    { name: "ENTRY ID", selector: "id" },
    // {
    //   name: "SL",
    //   selector: "sl",
    //   left: true,
    //   sortable: true,
    //   wrap: true,
    //   grow: 3,
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      name: "RECEIVED DATE",
      selector: "receiveddate",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Buyer",
      selector: "buyer",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "company",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Floor",
      selector: "floor",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
    },

    {
      name: "Pcs",
      selector: "pcs",
      left: true,
      sortable: true,
      wrap: true,
      grow: 3,
    },

    {
      name: "CARTON",
      selector: "totalcartonreceived",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "ACTION",
      wrap: true,
      grow: 3,
      screenLeft: true,
      selector: (row) => (
        // render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* {isdeletePermit === true && (
              <button
                disabled={parseInt(row.challancartonqty) > 0 ? true : false}
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Delete"
              >
                <i className="fa fa-trash"></i>
              </button>
            )} */}
          </li>
        </ul>
      ),
    },
  ];

  return (
    <>
      {/* <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Received Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={packingDate}
                        value={packingDate}
                        onChange={(e) => {
                          setPackingDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);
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
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(selectedBuyer.value, e.value, 0);
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            loadStyle(
                              selectedBuyer.value,
                              selectedSeason.label,
                              e
                            );
                          }}
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <button
                  type="button"
                  className="btn btn-info ml-3"
                  onClick={() => {
                    setData([]);
                    getGridList(
                      packingDate ? packingDate : 0,
                      selectedBuyer.value ? selectedBuyer.value : 0,
                      selectedSeason.value ? selectedSeason.value : 0,
                      selectedStyle.value ? selectedStyle.value : 0,
                      selectedPo.label ? selectedPo.label : 0
                    );
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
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
      </div> */}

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
      </div>
      {/* <ToastLoad />
      {isDisplay == true &&
        (data.items ? (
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
        ))} */}
    </>
  );
}
export default WarehouseStockreceivedList;
