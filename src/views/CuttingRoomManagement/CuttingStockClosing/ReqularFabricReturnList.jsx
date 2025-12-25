import React, { useContext, useState, useEffect } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import Select from "react-select";
import { parseInt } from "lodash";
import makeAnimated from "react-select/animated";
import ReportBaseURL from "src/axios/ReportUrl";
import {
  BulkDataToStringFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
  BulkDataToStringFnStar,
} from "src/CommonFunction";

function StyleClosingList() {
  const [page, setPage] = useState(1);
  const countPerPage = 15;
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const AddNew = () => {
    history.push("/cutting-reqular-fabric-return-create");
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const globalValue = useContext(GlobalValue);
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [itemData, setItemData] = useState([]);
  const [filters, setFilters] = useState([]);
  const [itemDtlData, setItemDtlData] = useState([]);
  const [filtersItemDtlData, setFiltersItemDtlData] = useState([]);
  const [orderData, setOrderData] = useState([]);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [detailsModal, setDetailsModal] = useState(false);
  const [tabelId, setTableId] = useState(0);
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);

  useEffect(() => {
    getGridList();
    GetUserDeletepermission();
  }, [page]);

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
      });
  };

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
  });

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  useEffect(() => {
    loadBuyerOptions();
    loadFloorId();
  }, []);

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const handleChangeSeason = (seasonId, styleName) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `cutting_stock/get_style_by_fabric_return/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleName)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (styleid) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;

    instance
      .post(
        `cutting_stock/get_operation_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        setOperationValue(res.data.res);
      });
  };

  const loadColor = (operation) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;

    instance
      .post(
        `cutting_stock/get_color_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };

  const loadBuyDate = (color) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;

    instance
      .post(
        `cutting_stock/get_buy_date_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });
  };

  const loadPo = (buyDate) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var operation = selectedOperation.label;
    var color = selectedModel.label;

    instance
      .post(
        `cutting_stock/get_po_by_fabric_return/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        var vResult = res.data.res;
        setPOOption(vResult);
      });
  };

  var columns = [
    {
      name: "return date",
      selector: "returndate",
      wrap: true,
      // width: "80px",
    },
    {
      name: "buyer",
      selector: "buyercode",
      wrap: true,
      // width: "80px",
    },
    {
      name: "season",
      selector: "seasonname",
      wrap: true,
    },
    {
      name: "style",
      selector: "stylename",
      wrap: true,
    },
    {
      name: "operation",
      selector: "operation",
      wrap: true,
    },
    {
      name: "color",
      selector: "color",
      wrap: true,
    },
    {
      name: "buy date",
      selector: "buydate",
      wrap: true,
    },
    {
      name: "po",
      selector: "pono",
      wrap: true,
    },
    {
      name: "floor",
      selector: "floorname",
      wrap: true,
    },
    {
      name: "ACTION",
      center: true,
      width: "250px",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.StatusDesc == 1 ? true : false}
              className="btn btn-outline-secondary btn-sm"
              onClick={() => handleEdit(row.id)}
              type="button"
              height="5px"
            >
              <i className="fa fa-edit"></i>
            </button>

            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-outline-primary btn-sm"
              onClick={() => handleViews(row.id)}
              type="button"
            >
              <i className="fa fa-file"></i>
            </button>
            {isdeletePermit === true && (
              <button
                disabled={row.status == 1 ? true : false}
                className="btn btn-outline-danger btn-sm"
                onClick={() => handleDelete(row)}
                type="button"
                height="5px"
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

  const getGridList = async () => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    var param1 = selectedBuyer.value || "0";
    var param2 = selectedSeason.value || "0";
    var param3 = selectedStyle.value || "0";
    var param4 = selectedOperation.label || "0";
    var param5 = selectedModel.label || "0";
    var param6 = selectedBuyDate.label || "0";
    var param7 = selectedPO.label || "0";
    var param8 = selectedFloorId.value || "0";
    var param9 = fromdate || "0";

    await instance
      .post(
        "cutting_stock/Cut_Fabric_Return_Grid/?param1=" +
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
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8 +
          "&param9=" +
          param9,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const getGridListForReset = async () => {
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = "0";
    var param2 = "0";
    var param3 = "0";
    var param4 = "0";
    var param5 = "0";
    var param6 = "0";
    var param7 = "0";
    var param8 = "0";
    var param9 = "0";

    await instance
      .post(
        "cutting_stock/Cut_Fabric_Return_Grid/?param1=" +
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
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8 +
          "&param9=" +
          param9,
        data
      )
      .then((res) => {
        console.log(res.data.res);
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const handleEdit = (id) => {
    history.push("/cutting-reqular-fabric-return-edit/" + id);

    // var url = window.location.href.split("#")[0];

    // window.open(
    //   url + "#/packing/packing-edit/" + id,
    //   "_blank",
    //   "noopener,noreferrer"
    // );
  };

  const handleDelete = (row) => {
    debugger;
    var finaldata = {};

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
                    "cutting_stock/DeleteFabricReturn",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (parseInt(res.data.res) == 999) {
                      toast.error("Data not deleted");
                    } else {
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

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setFromDate("");
    setToDate("");
    setSelectedOperation({ label: "", value: "" });
    setOperationValue([]);
    setSelectedModel({ label: "", value: "" });
    setModelOption([]);
    setSelectedBuyDate({ label: "", value: "" });
    setBuyDateOption([]);
    setBulkPO({ label: "", value: "" });
    setSelectedPO([{ label: "", value: "" }]);
    setPOOption([]);
    setSelectedFloorId({ label: "", value: "" });
    setData([]);

    getGridListForReset();
  };

  const handleViews = (Id) => {
    if (Id) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Cutting/RegularFabricReturn/RegularFabricReturn.aspx?";
      src = src + "tkcnfrce=" + Token + "&id=" + Id;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            {" "}
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      //defaultValue={fromdate}
                      value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedSeason({ label: "", value: "" });
                            setSeasonOption([]);

                            setSelectedStyle({ label: "", value: "" });
                            setStyleOption([]);

                            setSelectedOperation({ label: "", value: "" });
                            setOperationValue([]);

                            setSelectedModel({ label: "", value: "" });
                            setModelOption([]);

                            setSelectedBuyDate({ label: "", value: "" });
                            setBuyDateOption([]);

                            setBulkPO({ label: "", value: "" });
                            setSelectedPO([{ label: "", value: "" }]);
                            setPOOption([]);

                            handleChangeBuyer(e.value);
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
                      // isDisabled={data.length>0}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedStyle({ label: "", value: "" });
                              setStyleOption([]);

                              setSelectedOperation({ label: "", value: "" });
                              setOperationValue([]);

                              setSelectedModel({ label: "", value: "" });
                              setModelOption([]);

                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);

                              setBulkPO({ label: "", value: "" });
                              setSelectedPO([{ label: "", value: "" }]);
                              setPOOption([]);

                              handleChangeSeason(e.value, "0");
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedOperation({ label: "", value: "" });
                              setOperationValue([]);

                              setSelectedModel({ label: "", value: "" });
                              setModelOption([]);

                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);

                              setBulkPO({ label: "", value: "" });
                              setSelectedPO([{ label: "", value: "" }]);
                              setPOOption([]);

                              handleChangeStyle(e.value);
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                debugger;
                                handleChangeSeason(selectedSeason.value, e);
                              }
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              setSelectedModel({ label: "", value: "" }),
                              setModelOption([]),

                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),

                              setBulkPO({ label: "", value: "" }),
                              setSelectedPO([{ label: "", value: "" }]),
                              setPOOption([]),
                              loadColor(val.label)
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Model/Color:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={modelOption}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              setSelectedModel({
                                label: val.label,
                                value: val.value,
                              }),

                              setSelectedBuyDate({ label: "", value: "" }),
                              setBuyDateOption([]),

                              setBulkPO({ label: "", value: "" }),
                              setSelectedPO([{ label: "", value: "" }]),
                              setPOOption([]),

                              loadBuyDate(val.label)
                            )
                          }
                          value={{
                            label: selectedModel.label,
                            value: selectedModel.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buy Date:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={buydateOption}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              setSelectedBuyDate({
                                label: val.label,
                                value: val.value,
                              }),

                              setBulkPO({ label: "", value: "" }),
                              setSelectedPO([{ label: "", value: "" }]),
                              setPOOption([]),

                              loadPo(val.label)
                            )
                          }
                          value={{
                            label: selectedBuyDate.label,
                            value: selectedBuyDate.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Po:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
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
                          options={pOOption}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              setSelectedPO({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedPO.label,
                            value: selectedPO.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Floor:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              clearIndicator: ClearIndicatorStyles,
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                            }}
                            options={floorItemOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedFloorId({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedFloorId.value,
                              label: selectedFloorId.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-9  d-flex justify-content-end">
                <button
                  style={{ borderRadius: "5px" }}
                  type="button"
                  className="btn btn-info ml-3"
                  // onClick={resetForm}
                  onClick={() => {
                    setData([]);
                    getGridList();
                  }}
                  data-toggle="tooltip"
                  data-placement="Find"
                  title="Find"
                >
                  <i className="fa fa-search"> </i>
                </button>
                <button
                  style={{ borderRadius: "5px" }}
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
            style={{ borderRadius: "5px" }}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
      </div>
      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{ overflow: "auto" }}
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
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
        </Grid>
      </Grid>
    </>
  );
}
export default StyleClosingList;
