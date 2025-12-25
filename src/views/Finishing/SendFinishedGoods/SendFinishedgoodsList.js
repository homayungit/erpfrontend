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
import LoaderBar from "src/reusable/LoaderBar";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { confirmAlert } from "react-confirm-alert";

function SendFinishedgoodsList() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const [page, setPage] = useState(1);
  const [page1, setPage1] = useState(1);

  const countPerPage = 15;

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

  const [challanOption, setChallanOption] = useState([]);
  const [selectedChallan, setSelectedChallan] = useState({
    label: "",
    value: "",
  });

  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });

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
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [packingDate, setPackingDate] = useState("");
  const [isDisplay, setIsDisplay] = useState(false);

  const [sendViewData, setSendViewData] = useState([]);
  const [showSendModal, setShowSendModal] = useState(false);
  const [sendViewPackingDate, setSendViewPackingDate] = useState(null);
  const [sendViewChalanNo, setSendViewChalanNo] = useState(null);
  const [sendViewTotalBalance, setSendViewTotalBalance] = useState(0);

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
  //   loadChallan("0");
  //   loadFloor();
  //   loadBuyer();
  //   loadStyle(0, 0, 0);
  //   loadPo(0, 0, 0, 0);
  //   getGridList(
  //     packingDate ? packingDate : 0,
  //     selectedBuyer.value ? selectedBuyer.value : 0,
  //     selectedSeason.value ? selectedSeason.value : 0,
  //     selectedStyle.value ? selectedStyle.value : 0,
  //     selectedPo.label ? selectedPo.label : 0,
  //     selectedChallan.value ? selectedChallan.value : 0,
  //     selectedFloor.label ? selectedFloor.label : 0
  //   );
  //   GetUserDeletepermission();
  // }, [page]);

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
    setPage(1);
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setPackingDate("");
    setChallanOption([]);
    setSelectedChallan({ label: "", value: "" });

    setSelectedFloor({ label: "", value: "" });
    setFloorOption([]);
    //setSelectedFloor(null);

    loadChallan("0");
    loadFloor();
    loadBuyer();
    loadStyle(0, 0, 0);
    loadPo(0, 0, 0, 0);

    setData([]);
    setDetailData([]);
    getGridList1(0, 0, 0, 0, 0, 0, 0);
  };

  const getGridList = async (
    sendDate,
    buyerId,
    seasonId,
    styleId,
    po,
    challanNo,
    floorName
  ) => {
    // //debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    if (parseInt(challanNo) > 0) {
      var param1 = 0;
      var param2 = 0;
      var param3 = 0;
      var param4 = 0;
      var param5 = 0;
      var param6 = challanNo ? challanNo : 0;
      var param7 = 0;
      // var param7 = 0;
    } else {
      var param1 = sendDate ? sendDate : 0;
      var param2 = buyerId
        ? buyerId
        : selectedBuyer.value
        ? selectedBuyer.value
        : 0;
      var param3 = seasonId
        ? seasonId
        : selectedSeason.value
        ? selectedSeason.value
        : 0;
      var param4 = styleId
        ? styleId
        : selectedStyle.value
        ? selectedStyle.value
        : 0;
      var param5 = po ? po : selectedPo.label ? selectedPo.label : 0;
      // var param6 = globalValue.userid;
      var param6 = challanNo ? challanNo : 0;
      var param7 = floorName
        ? floorName
        : selectedFloor.label
        ? selectedFloor.label
        : 0;

      // var param7 = floorName
      //   ? floorName
      //   : selectedFloor.label
      //   ? selectedFloor.label
      //   : 0;
    }

    await instance
      .post(
        "SendFinishGoods/Finishing_Grid/?param1=" +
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
          param7,
        data
      )
      .then((res) => {
        // //debugger;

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

  const getGridList1 = async (
    sendDate,
    buyerId,
    seasonId,
    styleId,
    po,
    challanNo,
    floorName
  ) => {
    //debugger;
    var data = {
      skip: 1,
      take: 15,
    };

    var param1 = 0;
    var param2 = 0;
    var param3 = 0;
    var param4 = 0;
    var param5 = 0;
    var param6 = 0;
    var param7 = 0;
    var param7 = 0;

    await instance
      .post(
        "SendFinishGoods/Finishing_Grid/?param1=" +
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
          param7,
        data
      )
      .then((res) => {
        //debugger;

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

  const loadChallan = (challanNo) => {
    return instance
      .post(
        `SendFinishGoods/get_finishing_search_challan/${encodeURIComponent(
          challanNo
        )}`
      )
      .then((res) => setChallanOption(res.data.res));
  };

  const loadFloor = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_floor`)
      .then((res) => setFloorOption(res.data.res));
  };

  const loadBuyer = () => {
    return instance
      .post(`SendFinishGoods/get_finishing_search_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_search_season/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    ////debugger;

    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_style/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_search_po/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const AddNew = () => {
    // history.push("/Finishing/SendFinishedgoodsCreate");
    history.push("/Finishing/SendFinishedgoodsListPackWise");
  };

  const handleEdit = (id) => {
    history.push({
      pathname: "/Finishing/SendFinishedgoodsEdit/" + id,
    });
  };

  const handleDelete = (row) => {
    var finaldata = {};
    //debugger;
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
                    "SendFinishGoods/DeleteSendFinishGoodsMaster",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList(0, 0, 0, 0, 0, 0, 0);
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

  const columns = [
    { name: "ID", selector: "id", hide: 2000 },
    {
      name: "SEND ID",
      selector: "id",
      sortable: true,
      wrap: true,
      grow: 2,
      hide: 2000,
    },
    {
      name: "CHALLAN NO",
      selector: "sendChallanNo",
      sortable: true,
      wrap: true,
      // grow: 3,
    },
    {
      name: "SEND DATE",
      selector: "sendingdate",
      sortable: true,
      wrap: true,
      // grow: 3,
    },
    {
      name: "COMPANY",
      selector: "company",
      sortable: true,
      wrap: true,
      // grow: 3,
    },
    {
      name: "FLOOR",
      selector: "sentFromDesc",
      sortable: true,
      wrap: true,
      // grow: 3,
    },
    {
      name: "CTN QTY",
      selector: "totalcartonqty",
      sortable: true,
      wrap: true,
      // grow: 6,
    },
    {
      name: "ENTRY BY",
      selector: "entryBy",
      sortable: true,
      wrap: true,
      // grow: 3,
    },
    {
      name: "Action",
      right: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info btn-sm rounded-0"
              onClick={() => {
                GetMasterByID(row.id);
                setShowSendModal(true);
              }}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="View"
            >
              <i className="fa fa-eye"></i>
            </button>
            <button
              // disabled={row.status == 1 ? true : false}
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
                disabled={row.status == 1 ? true : false}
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
      // grow: 8,
    },
  ];

  const handleCloseSendModal = (value) => {
    ////debugger;
    if (value === true) {
      setShowSendModal(false);
    }
  };

  const GetMasterByID = async (SendId) => {
    setSendViewPackingDate(null);
    setSendViewChalanNo(null);
    setSendViewTotalBalance(0);
    setSendViewData([]);
    //debugger
    instance
      .post(
        `SendFinishGoods/get_cartonlist_sending_by_view/${encodeURIComponent(
          SendId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);

        console.log(result);

        if (result !== null) {
          setSendViewPackingDate(result[0].SendingDate);
          setSendViewChalanNo(result[0].SendChallanNo);

          var vArray = result[0].details;

          var total = 0;
          vArray.forEach((e) => {
            total = parseInt(total) + parseInt(e.Balance);
          });
          setSendViewTotalBalance(parseInt(total));

          setSendViewData(result[0].details);
        }
      });
  };

  var sendViewColumns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "COMPANY",
      field: "Company",
    },
    {
      title: "FLOOR",
      field: "SentFloor",
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },

    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "PCS QTY",
      field: "PcsQty",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },
    // {
    //   title: "TOTAL CARTON",
    //   field: "CartonQty",
    // },
    {
      title: "SEND CTN",
      field: "Balance",
    },
    // {
    //   title: "PCS PER CARTON",
    //   field: "PcsPerCarton",
    // },
    {
      title: "MSU",
      field: "cbmName",
    },
    {
      title: "CBM",
      field: "cbm",
    },
    {
      title: "PER CTN WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "STATUS",
      field: "Status",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    // {
    //   title: "PCD",
    //   field: "PCD",
    // },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "SEND STATUS",
      field: "SendStatus",
    },
    {
      title: "ENTRY BY",
      field: "EntryBy",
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Challan No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={challanOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedPo({ label: "", value: "" });
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedSeason({ label: "", value: "" });
                            setSelectedBuyer({ label: "", value: "" });
                            setPackingDate("");
                            setSelectedFloor({ label: "", value: "" });

                            setSelectedChallan({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadChallan(e);
                            }
                          }}
                          value={{
                            value: selectedChallan.value,
                            label: selectedChallan.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Send Date:</label>
                    <div className="col-md-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={packingDate}
                        value={packingDate}
                        onChange={(e) => {
                          setPackingDate(e.target.value);
                          setSelectedChallan({ label: "", value: "" });
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFloor({
                              label: e.label,
                              value: e.label,
                            });
                            setSelectedChallan({ label: "", value: "" });
                            setSelectedBuyer({ label: "", value: "" });
                            setSelectedSeason({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedFloor.label,
                            label: selectedFloor.label,
                          }}
                        />
                      )}
                      name="floor"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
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
                            setSelectedChallan({ label: "", value: "" });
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedChallan({ label: "", value: "" });
                              loadStyle(selectedBuyer.value, e.value, 0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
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
                              setSelectedChallan({ label: "", value: "" }),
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
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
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
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-7">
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
                              setSelectedChallan({ label: "", value: "" }),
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
              <div className="form-group col-md-3">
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
                      selectedPo.label ? selectedPo.label : 0,
                      selectedChallan.value ? selectedChallan.value : 0,
                      selectedFloor.label ? selectedFloor.label : 0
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
                    // title="Solid Packing List"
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
        ))}

      <Modal
        dialogClassName="my-modal"
        show={showSendModal}
        onHide={() => handleCloseSendModal(true)}
        backdrop="static"
        keyboard={false}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Send Finish Goods</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="card">
            <div>
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row">
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label">
                          Sent Date:
                        </label>
                        <div className="col-md-8">
                          <input
                            type="date"
                            style={inputStyle}
                            name="date"
                            id="date"
                            defaultValue={sendViewPackingDate}
                            value={sendViewPackingDate}
                            readOnly
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Challan No:
                        </label>
                      </div>
                      <div className="col-lg-8">
                        <input
                          readOnly
                          defaultValue={sendViewChalanNo}
                          value={sendViewChalanNo}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3"></div>
                  <div className="form-group col-md-3">
                    <div className="row  bg-info p-2 mr-3 ">
                      <div className="col-lg-5 text-right">
                        <label className="control-label">
                          Total Send Carton:
                        </label>
                      </div>
                      <div className="col-lg-7">
                        <input
                          readOnly
                          type="text"
                          style={inputStyle}
                          name="totalIssueQty"
                          min="0"
                          step="0.01"
                          value={sendViewTotalBalance}
                          ref={register({ required: true })}
                          onChange={(e) => {}}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                columns={sendViewColumns}
                data={sendViewData}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  // selection: true,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
                    height: "12px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "580px",
                  minBodyHeight: "300px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="danger"
            onClick={() => {
              handleCloseSendModal(true);
            }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal> */}
    </>
  );
}
export default SendFinishedgoodsList;
