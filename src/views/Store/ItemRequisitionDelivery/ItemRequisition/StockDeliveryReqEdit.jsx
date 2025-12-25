import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import jwt_decode from "jwt-decode";

function StockDeliveryReqEdit() {
  const history = useHistory();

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
  const [tempData, setTempData] = useState([]);
  const [data, setData] = useState([]);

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

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState({
    label: "",
    value: "",
  });

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });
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

  const [itemStatus, setItemStatus] = useState({
    GeneralItem: false,
    StoreItem: true,
  });
  const [StoreItemName, setStoreItemName] = useState();
  const [StoreQuantity, setStoreQuantity] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: "",
  });
  const [itemIsReturnable, setItemIsReturnable] = useState(1);
  const [isApprove, setIsApprove] = useState(1);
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
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [totalReqQty, setTotalReqQty] = useState();
  const [totalRollQty, setTotalRollQty] = useState();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  useEffect(() => {
    loadUserOptions("0");
    GetMasterByID();
    loadCompany();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const GetMasterByID = async () => {
    instance
      .post(`ItemDeliveryReq/get_stock_data_by_id/${encodeURIComponent(Id)}`)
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

  var columns2 = [
    {
      title: "Type",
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
      title: "Gmt Color",
      field: "ColorDisplay",
      cellStyle: {
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        // width: 300,
        minWidth: 200,
      },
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
      title: "Pre. Req Qty",
      field: "StockQty",
    },
    {
      title: "Pre. Roll",
      field: "PreviousRoll",
    },
    {
      title: "Req Qty",
      headerStyle: {
        backgroundColor: "#9DBDFF",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.StockReqQty ? props.StockReqQty : ""}
            min="0"
            step="1"
            onChange={(e) => {
              if (parseFloat(e.target.value) > parseFloat(props.StockQty)) {
                e.target.value = 0;
                props.StockReqQty = 0;
                toast.error(
                  "Requisition quantity value cannot be more than total quantity"
                );
              } else {
                props.StockReqQty = e.target.value;
              }
              setData((data) => [...data]);

              var vTotalReqQty = 0;
              data.map((ele) => {
                vTotalReqQty =
                  parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
              });
              setTotalReqQty(parseFloat(vTotalReqQty).toFixed(3));
            }}
          />
        );
      },
    },

    {
      title: "Roll",
      headerStyle: {
        backgroundColor: "#9DBDFF",
      },
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.Roll ? props.Roll : ""}
            min="0"
            step="1"
            onChange={(e) => {
              props.Roll = parseInt(e.target.value);
              setData((data) => [...data]);
              var vTotalRollQty = 0;
              data.map((ele) => {
                vTotalRollQty = vTotalRollQty + ele.Roll;
              });
              setTotalRollQty(vTotalRollQty);
            }}
          />
        );
      },
    },
    {
      title: "Is Returnable",
      width: "50px",
      cellStyle: { textAlign: "center" },
      render: (props, olddata) => {
        return (
          <input
            style={{ height: "25px", width: "25px" }}
            type="checkbox"
            checked={props.IsReturnable ? "checked" : ""}
            onChange={(e) => {
              if (e.target.checked == true) {
                props.IsReturnable = 1;
                props.IsReturnableText = "Yes";
              } else {
                props.IsReturnable = 0;
                props.IsReturnableText = "No";
              }
              setData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "UOM",
      field: "uom",
    },
    {
      title: "description",
      field: "description",
    },
    {
      title: "remarks",
      field: "remarks",
    },
    {
      title: "Item / PDM Code",
      field: "pdmcode",
    },
    // {
    //   title: "Item Color",
    //   field: "itemcolor",
    // },
    {
      title: "Item Color",
      field: "ItemcolorDisplay",
      cellStyle: {
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        // width: 250,
        minWidth: 200,
      },
    },
    {
      title: "Item Size",
      field: "itemsize",
    },
  ];

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadNameOfToOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_name_of_to/${encodeURIComponent(param)}`)
      .then((res) => setNameOfToOption(res.data.res));
  };

  const loadRefMobileOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_ref_mobile/${encodeURIComponent(param)}`)
      .then((res) => setRefMobileOption(res.data.res));
  };

  const loadAddressOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_address/${encodeURIComponent(param)}`)
      .then((res) => setAddressOption(res.data.res));
  };

  const loadAttentionOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_attention/${encodeURIComponent(param)}`)
      .then((res) => setAttentionOption(res.data.res));
  };

  const loadVehicleNoOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_vehicle_no/${encodeURIComponent(param)}`)
      .then((res) => {
        setVehicleNoOption(res.data.res);
      });
  };

  const loadDriverNameOption = (value) => {
    const param = value || "0";
    instance
      .post(`ItemDeliveryReq/get_driver_name/${encodeURIComponent(param)}`)
      .then((res) => {
        setDriverNameOption(res.data.res);
      });
  };

  const loadUserOptions = (id) => {
    id === undefined ? (id = "undefined") : (id = id);

    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => {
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

  const postAllData = () => {
    //debugger;
    if (
      selectedUser.value &&
      selectedNameOfTo.label &&
      selectedAddress.label &&
      selectedAttention.label &&
      selectedRefMobile.label &&
      mobileNo &&
      address &&
      selectedCompany.label
    ) {
      var DetailArray = [];
      var masterData = {};

      data.forEach((data) => {
        DetailArray.push({
          id: data.DeliveryReqDetailsId,
          deliveryreqmasterid: data.DeliveryReqMasterId,
          itemtype: data.ItemType,
          requirementsheetdetailid: data.RequirementSheetDetailId,
          buyerid: data.BuyerId,
          seasonid: data.SeasonId,
          style: data.Style,
          modelcolor: data.Color,
          itemgroupid: data.ItemGroupId,
          itemdeliveryqty: parseFloat(data.StockReqQty).toFixed(3),
          roll: data.Roll,
          isreturnable: data.IsReturnable ? data.IsReturnable : 0,
          itemid: data.itemid,
          itemcolorid: data.itemcolorid,
          itemsizeid: data.itemsizeid,
          uomid: data.uomid,
          itemcategoryid: data.itemcategoryid,
          active: 1,
          itemname: data.itemname,
          buyername: data.BuyerName,
          description: data.description,
          comments: data.remarks,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      if (DetailArray.length > 0) {
        masterData.id = masterId;
        masterData.nameofsendto = selectedNameOfTo.label || "";
        masterData.mobileofsendto = selectedRefMobile.label || "";
        masterData.addressofsendto = selectedAddress.label || "";
        masterData.attentionofsendto = selectedAttention.label || "";
        masterData.responsiblepersonid = selectedUser.value;
        masterData.mobileno = mobileNo;
        masterData.address = address ? address : "";
        masterData.gatepasscompanyid = selectedCompany.value
          ? selectedCompany.value
          : null;

        masterData.vehicleno = selectedVehicleNo.label;
        masterData.drivername = selectedDriverName.label;
        masterData.drivermobile = DriverMobile;
        masterData.vehiclelockno = VehicleLockNo;

        masterData.detailData = DetailArray;

        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "ItemDeliveryReq/AddUpdateStockDeliveryReq",
            JSON.stringify(master)
          )
          .then((res) => {
            if (parseInt(res.data.res) > 0) {
              toast.success(`Successfully Updated`);
              setTimeout(function () {
                // resetForm();
                backToList();
              }, 1200);
            } else {
              toast.error(`Data not Updated!!!`);
              setIsSubmitDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
        setIsSubmitDisable(false);
      }
    } else {
      toast.error(`Please select all required filed.`);
      setIsSubmitDisable(false);
    }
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
            columns={columns2}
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
                <div className="col-lg-6"></div>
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
                <div className="col-lg-2"></div>
              </div>
            </div>
          </div>
          <div className="form-row" style={{ paddingTop: "10px" }}>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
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
                        freeSolo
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
                        onInputChange={(e, value) => {
                          if (e) {
                            loadNameOfToOption(value);
                            if (value !== "") {
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedNameOfTo({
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
                            loadAddressOption(value);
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
                            loadAttentionOption(value);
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
            </div>{" "}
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
                              loadRefMobileOption(value);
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
                            loadUserOptions(val);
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
                            loadVehicleNoOption(value);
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
                            loadDriverNameOption(value);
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
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={companyOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedCompany({
                            label: e.label,
                            value: e.value,
                          });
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
                  {parseInt(isApprove) == 0 && (
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-primary"
                      disabled={isSubmitDisable}
                      onClick={() => {
                        setIsSubmitDisable(true);
                        postAllData();
                      }}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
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
    </div>
  );
}
export default StockDeliveryReqEdit;
