import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import $, { map } from "jquery";
import jwt_decode from "jwt-decode";
import { values } from "lodash";

function StoreItemApproval() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();
  const [masterId, setMasterId] = useState();
  const [data, setData] = useState([]);
  const [isApprove, setIsApprove] = useState(1);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [nameOfToOption, setNameOfToOption] = useState();
  const [selectedNameOfTo, setSelectedNameOfTo] = useState({
    label: "",
    value: "",
  });

  const [addressOption, setAddressOption] = useState();
  const [selectedAddress, setSelectedAddress] = useState({
    label: "",
    value: "",
  });

  const [attentionOption, setAttentionOption] = useState();
  const [selectedAttention, setSelectedAttention] = useState({
    label: "",
    value: "",
  });

  const [refMobileOption, setRefMobileOption] = useState();
  const [selectedRefMobile, setSelectedRefMobile] = useState({
    label: "",
    value: "",
  });
  const [mobileNo, setMobileNo] = useState();
  const [address, setAddress] = useState();
  const [VehicleNoOption, setVehicleNoOption] = useState();
  const [selectedVehicleNo, setSelectedVehicleNo] = useState({
    label: "",
    value: "",
  });
  const [DriverNameOption, setDriverNameOption] = useState();
  const [selectedDriverName, setSelectedDriverName] = useState({
    label: "",
    value: "",
  });
  const [DriverMobile, setDriverMobile] = useState();
  const [VehicleLockNo, setVehicleLockNo] = useState();
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [isModalShow, setIsModalShow] = useState(false);
  const [remark, setRemark] = useState("");
  const [totalReqQty, setTotalReqQty] = useState();
  const [totalRollQty, setTotalRollQty] = useState();

  useEffect(() => {
    GetMasterByID();
  }, []);

  const backToList = () => {
    history.goBack();
    //reset();
  };

  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`ItemDeliveryReq/get_store_item_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        var vTotalReqQty = 0,
          vTotalRollQty = 0;

        if (result !== null) {
          setData(result[0].DetailsData);

          result[0]?.DetailsData?.map((ele) => {
            vTotalReqQty =
              parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
            vTotalRollQty = vTotalRollQty + ele.Roll;
          });
          setTotalReqQty(parseFloat(vTotalReqQty).toFixed(3));
          setTotalRollQty(vTotalRollQty);

          setMasterId(result[0].DeliveryReqMasterId);
          setIsApprove(result[0].IsApproved);
          setSelectedNameOfTo({
            label: result[0].NameOfSendTo,
            value: result[0].NameOfSendTo,
          });
          setSelectedRefMobile({
            label: result[0].MobileOfSendTo,
            value: result[0].MobileOfSendTo,
          });
          setSelectedAddress({
            label: result[0].AddressOfSendTo,
            value: result[0].AddressOfSendTo,
          });
          setSelectedAttention({
            label: result[0].AttentionOfSendTo,
            value: result[0].AttentionOfSendTo,
          });
          setSelectedUser({
            label: result[0].ResponsiblePersonName,
            value: result[0].ResponsiblePersonId,
          });
          setMobileNo(result[0].MobileNo);
          setAddress(result[0].Address);

          setSelectedVehicleNo({
            label: result[0].VehicleNo,
            value: result[0].VehicleNo,
          });
          setSelectedDriverName({
            label: result[0].DriverName,
            value: result[0].DriverName,
          });
          setDriverMobile(result[0].DriverMobile);
          setVehicleLockNo(result[0].VehicleLockNo);
          setSelectedCompany({
            label: result[0].CompanyName,
            value: result[0].CompanyId,
          });
        }
      });
  };

  var columns = [
    {
      title: "Item Type",
      field: "ItemType",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "season",
      field: "SeasonName",
    },
    {
      title: "style",
      field: "Style",
    },
    {
      title: "model/color",
      field: "Color",
    },
    {
      title: "Item Group",
      field: "itemgroup",
    },
    {
      title: "Item Name",
      field: "itemname",
    },
    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },
    {
      title: "Item Color",
      field: "itemcolor",
    },
    {
      title: "Item Size",
      field: "itemsize",
    },
    {
      title: "Req Qty",
      field: "StockReqQty",
      headerStyle: {
        backgroundColor: "#9DBDFF",
      },
    },
    {
      title: "Roll",
      field: "Roll",
      headerStyle: {
        backgroundColor: "#9DBDFF",
      },
    },
    {
      title: "UOM",
      field: "uom",
    },
    {
      title: "Returnable",
      field: "IsReturnable",
    },
  ];

  const Approve = async () => {
    const isApprove = 1,
      comment = 0;
    await instance
      .post(
        `ItemDeliveryReq/StoreGeneralItemReqApprove/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
          globalValue.adloginid
        )}/${encodeURIComponent(isApprove)}/${encodeURIComponent(comment)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (parseInt(result[0].ApproveStatus) == 0) {
          toast.error("Failed....!!");
        } else {
          toast.success("Approved");
          setTimeout(function () {
            backToList();
          }, 1200);
        }
      });
  };

  const handleApprove = () => {
    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to Approve this record?</p>
            <button className="btn btn-danger" onClick={onClose}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                Approve();
                onClose();
              }}
            >
              Yes, Approve it!
            </button>
          </div>
        );
      },
    });
  };

  const handleOpenModal = () => {
    setIsModalShow(true);
  };
  const handleCloseModal = () => {
    setRemark("");
    setIsModalShow(false);
  };
  const RejectRecord = async () => {
    const isApprove = 2,
      comment = remark ? remark : 0;
    await instance
      .post(
        `ItemDeliveryReq/StoreGeneralItemReqApprove/${encodeURIComponent(
          Id
        )}/${encodeURIComponent(globalValue.userid)}/${encodeURIComponent(
          globalValue.adloginid
        )}/${encodeURIComponent(isApprove)}/${encodeURIComponent(comment)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);

        if (parseInt(result[0].ApproveStatus) == 0) {
          toast.error("Failed....!!");
        } else {
          toast.success(`Rejected !`);
          setTimeout(function () {
            backToList();
          }, 600);
        }
      });
  };

  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <MaterialTable
            columns={columns}
            title={"ITEM DETAILS LIST"}
            icons={tableIcons}
            data={data}
            style={{
              boxShadow: "none",
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            options={{
              selection: false,
              filtering: false,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "11px",
                textTransform: "uppercase",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              maxBodyHeight: 500,
              actionsColumnIndex: -0,
              addRowPosition: "last",
            }}
          />
          <div
            className="form-row"
            style={{
              backgroundColor: "#90D1CA",
              paddingTop: "10px",
              // color: "white",
              marginLeft: "2px",
              marginRight: "2px",
            }}
          >
            <div className="form-group col-md-12">
              <div className="row">
                <div className="col-lg-8"></div>
                <div className="col-lg-2">
                  <p
                    style={{
                      color: "blue",
                      fontSize: "12px",
                      fontWeight: "700",
                    }}
                  >
                    Total Required Qty: {totalReqQty}
                  </p>
                </div>
                <div className="col-lg-2">
                  <p
                    style={{
                      color: "blue",
                      fontSize: "12px",
                      fontWeight: "700",
                    }}
                  >
                    Total Roll: {totalRollQty}
                  </p>
                </div>
                {/* <div className="col-lg-2"></div> */}
              </div>
            </div>
          </div>
          <div className="form-row" style={{ paddingTop: "10px" }}>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    {" "}
                    Name Of To (Company):
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="nameoftoid"
                    defaultValue={{
                      value: selectedNameOfTo.value
                        ? selectedNameOfTo.value
                        : "",
                      label: selectedNameOfTo.label
                        ? selectedNameOfTo.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo="false"
                        disabled="true"
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedNameOfTo.value
                            ? selectedNameOfTo.value
                            : "",
                          label: selectedNameOfTo.label
                            ? selectedNameOfTo.label
                            : "",
                        }}
                        options={nameOfToOption || []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedNameOfTo({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Address:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="addressid"
                    defaultValue={{
                      value: selectedAddress.value ? selectedAddress.value : "",
                      label: selectedAddress.label ? selectedAddress.label : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        disabled="true"
                        // disabled={
                        //   parseInt(editdata?.serial) > 0 ? true : false
                        // }
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedAddress.value
                            ? selectedAddress.value
                            : "",
                          label: selectedAddress.label
                            ? selectedAddress.label
                            : "",
                        }}
                        options={addressOption ? addressOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedAddress({
                              label: dddd,
                              value: dddd,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            // loadAddressOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedAddress({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>{" "}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Attention:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="attentionid"
                    defaultValue={{
                      value: selectedAttention.value
                        ? selectedAttention.value
                        : "",
                      label: selectedAttention.label
                        ? selectedAttention.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        disabled="true"
                        id={"combo-box-demo"}
                        // disabled={
                        //   parseInt(editdata?.serial) > 0 ? true : false
                        // }
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedAttention.value
                            ? selectedAttention.value
                            : "",
                          label: selectedAttention.label
                            ? selectedAttention.label
                            : "",
                        }}
                        options={attentionOption ? attentionOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedAttention({
                              label: dddd,
                              value: dddd,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            // loadAttentionOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedAttention({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Mobile No:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="refmobileid"
                      defaultValue={{
                        value: selectedRefMobile.value
                          ? selectedRefMobile.value
                          : "",
                        label: selectedRefMobile.label
                          ? selectedRefMobile.label
                          : "",
                      }}
                      render={({ onChange, value, label, name, ref }) => (
                        <Autocomplete
                          // readOnly={isReadOnly}
                          id={"combo-box-demo"}
                          // disabled={
                          //   parseInt(editdata?.serial) > 0 ? true : false
                          // }
                          disabled="true"
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedRefMobile.value
                              ? selectedRefMobile.value
                              : "",
                            label: selectedRefMobile.label
                              ? selectedRefMobile.label
                              : "",
                          }}
                          options={refMobileOption ? refMobileOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, value) => {
                            if (e) {
                              e.preventDefault();
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;

                              setSelectedRefMobile({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (e) {
                              // loadRefMobileOption(value);
                              if (value !== "") {
                                var dddd =
                                  e.target.value === 0
                                    ? e.target.innerText
                                    : e.target.value;
                                setSelectedRefMobile({
                                  label: dddd,
                                  value: dddd,
                                });
                              }
                            }
                          }}
                          style={{
                            // width: auto,
                            background: "white",
                            color: "black",
                            // fontWeight: 300,
                          }}
                          renderInput={(params) => (
                            <TextField
                              // type="number"
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Responsible Person:{" "}
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="id"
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
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            // loadUserOptions(val);
                            //   setisView(false);
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedUser({
                              label: val.username,
                              value: val.id,
                            })
                          )
                        }
                        value={{
                          value: selectedUser.value,
                          label: selectedUser.label,
                        }}
                        isDisabled
                      />
                    )}
                  />
                  {errors.id && (
                    <span style={{ color: "hotpink" }}>
                      {errors.id.id.message}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Mobile No:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="mobileno"
                    id="mobileno"
                    value={mobileNo}
                    onChange={(e) => {
                      setMobileNo(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Address:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="address"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Vehicle No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="nameoftoid"
                    defaultValue={{
                      value: selectedVehicleNo.value
                        ? selectedVehicleNo.value
                        : "",
                      label: selectedVehicleNo.label
                        ? selectedVehicleNo.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        disabled="true"
                        value={{
                          value: selectedVehicleNo.value
                            ? selectedVehicleNo.value
                            : "",
                          label: selectedVehicleNo.label
                            ? selectedVehicleNo.label
                            : "",
                        }}
                        options={VehicleNoOption || []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedVehicleNo({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            // loadVehicleNoOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedVehicleNo({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">
                    Name of Carrier/Driver:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="addressid"
                    defaultValue={{
                      value: selectedDriverName.value
                        ? selectedDriverName.value
                        : "",
                      label: selectedDriverName.label
                        ? selectedDriverName.label
                        : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        // disabled={
                        //   parseInt(editdata?.serial) > 0 ? true : false
                        // }
                        disabled="true"
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedDriverName.value
                            ? selectedDriverName.value
                            : "",
                          label: selectedDriverName.label
                            ? selectedDriverName.label
                            : "",
                        }}
                        options={DriverNameOption ? DriverNameOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedDriverName({
                              label: dddd,
                              value: dddd,
                            });
                            // setPo();
                            // setStyle();
                            // setColor();
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                            // loadDriverNameOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedDriverName({
                                label: dddd,
                                value: dddd,
                              });
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                            // type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>{" "}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Mobile:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="DriverMobile"
                    value={DriverMobile}
                    onChange={(e) => {
                      setDriverMobile(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Lock Number:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="VehicleLockNo"
                    value={VehicleLockNo}
                    onChange={(e) => {
                      setVehicleLockNo(e.target.value);
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Gate Pass Company:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        isDisabled
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        value={{
                          value: selectedCompany.value,
                          label: selectedCompany.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  {parseInt(isApprove) < 1 ? (
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-danger"
                      onClick={() => {
                        handleOpenModal();
                      }}
                    >
                      {" "}
                      Reject
                    </button>
                  ) : (
                    ""
                  )}
                  {parseInt(isApprove) > 0 ? (
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-primary"
                      disabled="true"
                    >
                      {" "}
                      <i className="fa fa-check "></i> Approved
                    </button>
                  ) : (
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-primary"
                      onClick={() => {
                        handleApprove();
                      }}
                    >
                      {" "}
                      Approve
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        size="lg"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <div>
              <b style={{ color: "red", fontSize: "18px" }}>Are you Sure !</b>
              <br />
              <div style={{ color: "grey", fontSize: "15px" }}>
                {" You want to Reject this record?"}
              </div>
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <div>
            <Grid container spacing={1}>
              <div className="col-lg-12 row">
                <div className="col-lg-2 text-right">Remark :</div>
                <div className="col-lg-10">
                  <textarea
                    rows="4"
                    style={{
                      width: "100%",
                      borderRadius: "4px",
                      color: "black",
                    }}
                    value={remark}
                    onChange={(event) => {
                      setRemark(event.target.value);
                    }}
                  ></textarea>
                </div>
              </div>
            </Grid>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            Button
            variant="success"
            onClick={() => RejectRecord()}
            style={{ borderRadius: "4px" }}
          >
            Reject it !
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
export default StoreItemApproval;
