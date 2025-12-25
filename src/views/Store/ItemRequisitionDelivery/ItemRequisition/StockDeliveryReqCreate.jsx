import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function StockDeliveryReqCreate() {
  const history = useHistory();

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

  const globalValue = useContext(GlobalValue);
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
  const [totalReqQty, setTotalReqQty] = useState();
  const [totalRollQty, setTotalRollQty] = useState();

  const [itemStatus, setItemStatus] = useState({
    GeneralItem: false,
    StoreItem: true,
  });
  const [StoreItemName, setStoreItemName] = useState();
  const [StoreBuyerCompany, setStoreBuyerCompany] = useState();
  const [Description, setDescription] = useState();
  const [StoreQuantity, setStoreQuantity] = useState();
  const [StoreRoll, setStoreRoll] = useState();
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: "",
  });
  const [itemIsReturnable, setItemIsReturnable] = useState(0);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [Remarks, setRemarks] = useState();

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

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  useEffect(() => {
    loadBuyer();
    loadStoreTypeOptions("0");
    loadUserOptions("0");
    LoadUom();
    loadCompany();
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  var columns = [
    // {
    //   title: "Type",
    //   field: "ItemType",
    // },
    {
      title: "Item Group",
      field: "itemgroup",
    },
    // {
    //   title: "Item Category",
    //   field: "itemcategory",
    // },
    // {
    //   title: "PO",
    //   field: "PoNo",
    // },
    // {
    //   title: "Gmt Color",
    //   field: "Color",
    // },
    {
      title: "Gmt Color",
      field: "ColorDisplay",
      cellStyle: {
        whiteSpace: "pre-wrap",
        wordWrap: "break-word",
        // width: 300,
        minWidth: 250,
      },
    },

    // {
    //   title: "Gmt Size",
    //   field: "size",
    // },
    {
      title: "Item Name",
      field: "itemname",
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
        minWidth: 250,
      },
    },
    {
      title: "Item Size",
      field: "itemsize",
    },
    {
      title: "Avai. Qty",
      field: "StockQty",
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
              if (parseInt(e.target.value) > parseInt(props.StockQty)) {
                e.target.value = 0;
                props.StockReqQty = 0;
                toast.error(
                  "Requisition quantity value cannot be more than total quantity"
                );
              } else {
                props.StockReqQty = e.target.value;
              }
              setData((data) => [...data]);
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
              // const value = e.target.value;
              // if (Number.isInteger(Number(value))) {
              //   props.Roll = value;
              //   setData((data) => [...data]);
              // }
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
  ];

  var columns2 = [
    {
      title: "Type",
      field: "ItemType",
    },
    {
      title: "Buyer/Company",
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
    // {
    //   title: "model/color",
    //   field: "Color",
    // }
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
      title: "Is Returnable",
      field: "IsReturnableText",
    },
    {
      title: "description",
      field: "description",
    },
    {
      title: "Remarks",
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

  const loadStoreTypeOptions = (Id) => {
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const LoadUom = () => {
    instance.post("Common/GetDropDownItemUOM").then((res) => {
      setItemUOMData(res.data.res);
    });
  };

  const getModelColor = (buyerId, seasonId, styleId) => {
    instance
      .post(
        `Grn/get_gmt_size_for_model/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${"0"}/${"0"}/${encodeURIComponent("0")}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const getStockData = () => {
    setTempData([]);
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleName = selectedStyle.label;
    var color = selectedModel.label;
    var itemGroupId = selectedItemGroup.value;

    if (buyerId && seasonId && styleName && color && itemGroupId) {
      instance
        .post(
          `ItemDeliveryReq/get_stock_data/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleName
          )}/${encodeURIComponent(color)}/${encodeURIComponent(itemGroupId)}`
        )
        .then((res) => {
          var vResult = JSON.parse(res.data.res);

          if (vResult) {
            setTempData(vResult);
          } else {
            setTempData([]);
            toast.error("Data not found");
          }
        });
    } else {
      toast.error("Please select all required fields");
    }
  };

  const resetForm = () => {
    setSelectedUser({ label: "", value: "" });
    setSelectedNameOfTo({ label: "", value: "" });
    setSelectedAddress({ label: "", value: "" });
    setSelectedAttention({ label: "", value: "" });
    setSelectedRefMobile({ label: "", value: "" });
    setMobileNo("");
    setAddress("");
    setItemStatus({ GeneralItem: false, StoreItem: true });
    setStoreItemName("");
    setStoreRoll("");
    setStoreQuantity("");
    setSelectedItemUOM({ label: "", value: "" });
    setItemIsReturnable(1);

    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setModelOption([]);
    setSelectedModel({ label: "", value: "" });
    setSelectedItemGroup({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    setTempData([]);
    setData([]);
  };

  const addToStoreItem = () => {
    debugger;
    var isExist = 0;
    var vTempData = [];
    var vTempLatestData = [];
    var vDetailsDataCheck = 0;
    var vTotalReqQty = 0;
    var vTotalRollQty = 0;

    tempData.map((val1) => {
      if (parseInt(val1.StockReqQty) > 0) {
        vDetailsDataCheck = 1;

        data.map((val2) => {
          if (
            val1.ItemGroupId == val2.ItemGroupId &&
            val1.RequirementSheetDetailId == val2.RequirementSheetDetailId
          ) {
            isExist = 1;
          }
        });

        if (isExist == 0) {
          vTempData.push(val1);
        }
      }
    });

    if (vDetailsDataCheck == 1) {
      if (isExist == 0) {
        tempData.map((val1) => {
          if (parseInt(val1.StockReqQty) < 1) {
            vTempLatestData.push(val1);
          }
        });

        data.map((ele) => {
          vTotalReqQty = parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
          vTotalRollQty = vTotalRollQty + ele.Roll;
        });

        vTempData.map((ele) => {
          vTotalReqQty = parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
          vTotalRollQty = vTotalRollQty + ele.Roll;
        });

        setData([...data, ...vTempData]);
        setTempData([...vTempLatestData]);
        setTotalReqQty(parseFloat(vTotalReqQty).toFixed(3));
        setTotalRollQty(vTotalRollQty);

        // setData((data) => [...data]);
      } else {
        toast.error("Item already added in selected list !");
      }
    } else {
      toast.error("Details data not found !");
    }
  };

  const addToGeneralItem = () => {
    if (StoreItemName && selectedItemUOM.value && parseFloat(StoreQuantity)) {
      var isExist = 0,
        vTempData = [
          {
            ItemType: "General Item",
            itemname: StoreItemName,
            uomid: selectedItemUOM.value,
            uom: selectedItemUOM.label,
            StockReqQty: parseFloat(StoreQuantity).toFixed(3),
            Roll: StoreRoll,
            IsReturnable: itemIsReturnable ? itemIsReturnable : 0,
            IsReturnableText: itemIsReturnable ? "Yes" : "No",
            BuyerName: StoreBuyerCompany,
            description: Description,
            remarks: Remarks,
          },
        ];
      debugger;
      var vTotalReqQty = parseFloat(StoreQuantity).toFixed(3),
        vTotalRollQty = StoreRoll ? StoreRoll : 0;

      data.map((ele) => {
        if (
          "General Item" == ele.ItemType &&
          StoreItemName == ele.itemname &&
          selectedItemUOM.value == ele.uomid
        ) {
          isExist = 1;
        }
      });

      if (isExist == 0) {
        data.map((ele) => {
          vTotalReqQty = parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
          vTotalRollQty = vTotalRollQty + ele.Roll;
        });

        setData([...data, ...vTempData]);
        setStoreItemName("");
        setStoreQuantity(0);
        setStoreRoll(0);
        setSelectedItemUOM({ label: "", value: "" });
        setStoreBuyerCompany("");
        setDescription("");
        setRemarks("");
        setTotalReqQty(parseFloat(vTotalReqQty).toFixed(3));
        setTotalRollQty(vTotalRollQty);
      } else {
        toast.error("Item already added in selected list !");
      }
    } else {
      toast.error("Please select all required fields");
    }
  };

  const postAllData = async () => {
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
          id: 0,
          itemtype: data.ItemType,
          deliveryreqmasterid: 0,
          requirementsheetdetailid: data.RequirementSheetDetailId,
          buyerid: data.BuyerId,
          seasonid: data.SeasonId,
          style: data.Style,
          modelcolor: data.Color,
          itemgroupid: data.ItemGroupId,
          itemdeliveryqty: data.StockReqQty,
          roll: data.Roll,
          isreturnable: data.IsReturnable ? data.IsReturnable : 0,
          itemid: data.itemid,
          itemcolorid: data.itemcolorid,
          itemsizeid: data.itemsizeid,
          uomid: data.uomid,
          itemcategoryid: data.itemcategoryid,
          itemname: data.itemname,
          buyername: data.BuyerName,
          description: data.description,
          active: 1,
          comments: data.remarks,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      });

      if (DetailArray.length > 0) {
        masterData.id = 0;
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

        await instance
          .post(
            "ItemDeliveryReq/AddUpdateStockDeliveryReq",
            JSON.stringify(master)
          )
          .then((res) => {
            if (parseInt(res.data.res) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm();
                backToList();
              }, 1200);
            } else {
              toast.error(`Data not saved!!!`);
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

  const handleCheckBox = (value) => {
    if (value == "GeneralItem") {
      setItemStatus({
        GeneralItem: true,
        StoreItem: false,
      });
    } else {
      setItemStatus({
        GeneralItem: false,
        StoreItem: true,
      });
    }
  };

  const handleReturnableCheckBox = (value) => {
    setItemIsReturnable(value.target.checked ? 1 : 0);
  };

  const handleRowDelete = (deletedData, resolve) => {
    var vTotalReqQty = 0,
      vTotalRollQty = 0;

    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    dataDelete.map((ele) => {
      vTotalReqQty = parseFloat(vTotalReqQty) + parseFloat(ele.StockReqQty);
      vTotalRollQty = vTotalRollQty + ele.Roll;
    });

    setData([...dataDelete]);
    setTotalReqQty(parseFloat(vTotalReqQty).toFixed(3));
    setTotalRollQty(vTotalRollQty);

    resolve();
  };

  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-4">
              <div className="row form-group">
                <label className="col-md-3 control-label p-0">
                  Add To Store Item?
                </label>
                <div className="col-lg-1">
                  <input
                    style={{
                      height: "25px",
                      width: "25px",
                      accentColor: "green",
                      backgroundColor: "green",
                    }}
                    type="checkbox"
                    checked={itemStatus.StoreItem ? "checked" : ""}
                    onChange={() => {
                      handleCheckBox("StoreItem");
                    }}
                  />
                </div>
                <label className="col-md-3  control-label p-0">
                  Add To General Item?
                </label>
                <div className="col-lg-1">
                  <input
                    style={{
                      height: "25px",
                      width: "25px",
                      accentColor: "green",
                      backgroundColor: "green",
                    }}
                    type="checkbox"
                    checked={itemStatus.GeneralItem ? "checked" : ""}
                    onChange={() => {
                      handleCheckBox("GeneralItem");
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-8">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{
                      borderRadius: "4px",
                    }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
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

          {itemStatus.GeneralItem && (
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buyer/Company:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle}
                      name="StoreBuyerCompany"
                      value={StoreBuyerCompany}
                      onChange={(e) => {
                        setStoreBuyerCompany(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Item:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      name="StoreItemName"
                      style={inputStyle}
                      value={StoreItemName}
                      onChange={(e) => {
                        setStoreItemName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Quantity:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="text"
                      style={inputStyle}
                      value={StoreQuantity ? StoreQuantity : ""}
                      onChange={(e) => {
                        setStoreQuantity(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Roll:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    <input
                      type="number"
                      style={inputStyle}
                      value={StoreRoll ? StoreRoll : ""}
                      onChange={(e) => {
                        setStoreRoll(parseInt(e.target.value));
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label  required">UOM:</label>
                  </div>
                  <div className="col-md-8 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={itemUOMData}
                          onChange={(e) => {
                            setSelectedItemUOM({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedItemUOM.value,
                            label: selectedItemUOM.label,
                          }}
                        />
                      )}
                      name="unitid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Item Description:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    {/* <input
                      type="text"
                      style={inputStyle}
                      name="Description"
                      value={Description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                      }}
                    /> */}
                    <textarea
                      className="col-lg-12"
                      // placeholder="Enter Remarks"
                      value={Description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                      }}
                      // ref={register}
                      name="descriptionTxt"
                      id="descriptionTxt"
                      rows="4"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-md-8 pb-0">
                    {/* <input
                      type="text"
                      style={inputStyle}
                      name="Description"
                      value={Remarks}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                    /> */}
                    <textarea
                      className="col-lg-12"
                      // placeholder="Enter Remarks"
                      value={Remarks}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                      // ref={register}
                      name="remarksTxt"
                      id="remarksTxt"
                      rows="4"
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row form-group">
                  <label className="col-md-3  control-label p-0">
                    Is Returnable?
                  </label>
                  <div className="col-lg-1">
                    <input
                      style={{ height: "25px", width: "25px" }}
                      type="checkbox"
                      checked={itemIsReturnable ? "checked" : ""}
                      onChange={handleReturnableCheckBox}
                    />
                  </div>
                  <div className="col-lg-8">
                    <button
                      style={{
                        borderRadius: "5px",
                      }}
                      type="button"
                      className="btn btn-info"
                      onClick={addToGeneralItem}
                    >
                      <i className="fa fa-plus"> </i> Add to list
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          {itemStatus.StoreItem && (
            <>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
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
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOption([]);
                              setSelectedModel({ label: "", value: "" });
                              setSelectedItemGroup({ label: "", value: "" });
                              setTempData([]);
                              handleChangeBuyer(e.value);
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
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
                                setModelOption([]);
                                setSelectedModel({ label: "", value: "" });
                                setSelectedItemGroup({
                                  label: "",
                                  value: "",
                                });
                                setTempData([]);

                                loadStyle(selectedBuyer.value, e.value);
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
                      <label className="control-label  required">Style:</label>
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
                            onChange={(val) => {
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              });

                              setModelOption([]);
                              setSelectedModel({ label: "", value: "" });
                              setSelectedItemGroup({ label: "", value: "" });
                              setTempData([]);

                              getModelColor(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value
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
                            options={modelOption}
                            onChange={(val) => {
                              setSelectedModel({
                                label: val.label,
                                value: val.value,
                              });

                              setSelectedItemGroup({ label: "", value: "" });
                              setTempData([]);
                            }}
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
              </div>
              <div className="form-row">
                <div className="form-group pull-right col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Item Group:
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
                            options={itemGroupData}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedItemGroup({
                                label: e.label,
                                value: e.value,
                              });
                              setTempData([]);
                            }}
                            value={{
                              value: selectedItemGroup.value,
                              label: selectedItemGroup.label,
                            }}
                            // isDisabled
                          />
                        )}
                        name="itemgroup"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group pull-right col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right"></div>
                    <div className="col-lg-8">
                      <button
                        className="btn btn-info"
                        style={{
                          borderRadius: "4px",
                        }}
                        type="button"
                        onClick={() => {
                          getStockData();
                        }}
                      >
                        <i className="fa fa-search"></i>Find
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {tempData.length > 0 && (
                <>
                  <MaterialTable
                    columns={columns}
                    title={selectedItemGroup.label + " Details"}
                    icons={tableIcons}
                    data={tempData}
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
                      actionsColumnIndex: -1,
                      addRowPosition: "last",
                    }}
                  />
                  <div className="col-md-12 text-right">
                    <button
                      style={{
                        borderRadius: "4px",
                        // padding: "5px",
                        // margin: "10px",
                      }}
                      type="button"
                      className="btn btn-info ml-3"
                      onClick={addToStoreItem}
                    >
                      <i className="fa fa-plus"> </i> Add to list
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {data.length > 0 && (
            <>
              <MaterialTable
                columns={columns2}
                title={"SELECTED ITEM LIST"}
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
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                        toast.success(`Deleted`);
                      }, 700);
                    }),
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
                          value: selectedAddress.value
                            ? selectedAddress.value
                            : "",
                          label: selectedAddress.label
                            ? selectedAddress.label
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
                      <label className="control-label required">
                        Attention:
                      </label>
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
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Mobile No:
                        </label>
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
                      <label className="control-label required">
                        Mobile No:
                      </label>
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
                              setIsSubmitDisable(false);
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
                <div className="form-group col-md-9">
                  <div className="form-row justify-content-end">
                    <div className="pull-right">
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-primary"
                        onClick={() => {
                          setIsSubmitDisable(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisable}
                        // disabled={data.length == 0}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i> Submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default StockDeliveryReqCreate;
