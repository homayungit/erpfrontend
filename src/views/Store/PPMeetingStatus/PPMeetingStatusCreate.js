import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,

  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";

function PPMeetingStatusCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  // first part

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [bulkStyleLabel, setBulkStyleLabel] = useState("0");

  const [orderGroupOption, setOrderGroupOption] = useState([]);
  const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
  const [bulkOrderGroup, setBulkOrderGroup] = useState("0");

  const [pOOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState([]);
  const [bulkPO, setBulkPO] = useState("0");

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  //second part

  const [itemCategoryData, setItemCategoryData] = useState([]);
  const [selectedItemCategory, setSelectedItemCategory] = useState({
    label: "",
    value: 0,
  });

  const [itemData, setItemData] = useState([]);
  const [selectedItem, setSelectedItem] = useState({
    label: "",
    value: 0,
    stcode: "",
    hscode: "",
    bitemcode: "",
    itemname: "",
    remarks: "",
    fabricModel: "",
    r3Code: "",
  });

  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });
  const [selectedItemUOMModal, setSelectedItemUOMModal] = useState({
    label: "",
    value: 0,
  });

  const [itemGMTData, setItemGMTData] = useState([]);
  // const [selectedItemGMT, setSelectedItemGMT] = useState({label: "", value: 0});
  const [selectedItemGMT, setSelectedItemGMT] = useState([]);
  const [bulkSize, setBulkSize] = useState("0");
  const [bulkSizeLabel, setBulkSizeLabel] = useState("0");

  const [buyerBrandData, setBuyerBrandData] = useState([]);
  const [selectedBuyerBrand, setSelectedBuyerBrand] = useState({
    label: "",
    value: 0,
  });

  const [itemBrandData, setItemBrandData] = useState([]);
  const [selectedItemBrand, setSelectedItemBrand] = useState({
    label: "",
    value: 0,
  });
  const [selectedItemBrandModal, setSelectedItemBrandModal] = useState({
    label: "",
    value: 0,
  });

  const [orderQty, setOrderQty] = useState(0);
  const [consumption, setConsumption] = useState(0);
  const [notes, setNotes] = useState(null);
  const [wastage, setWastage] = useState(0);
  const [checkValidated, setCheckValidated] = useState(false);
  const [itemSizeModalSetup, setItemSizeModalSetup] = useState(false);
  const [gmtSizeModalSetup, setGmtSizeModalSetup] = useState(false);

  const [itemSizeList, setItemSizeList] = useState([]);
  const [selectedItemSize, setSelectedItemSize] = useState({
    label: "",
    value: "",
    meter: 1,
  });
  const [itemSizeName, setItemSizeName] = useState(null);
  const [calculationParameter, setCalculationParameter] = useState(null);
  const [meter, setMeter] = useState(1);
  const [colorModal, setColorModal] = useState(false);

  const [data, setData] = useState([]);
  const [sizeData, setSizeData] = useState([]);
  const [selectedSizeList, setSelectedSizeList] = useState([]);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  useEffect(() => {
    loadBuyerOptions();
    loadItemGroupOptions();
    initialLoadOptions();
    onChangeValidateFn();

    loadItemSize();
    loadBrandData();
  }, []);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);
    setOrderQty(0);
    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");
    setOrderGroupOption([]);
    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);
    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");
    setItemGMTData([]);
    setBulkSize("0");
    setSelectedItemGMT([]);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
    loadColor(buyer);
    setData([]);
  };

  const loadColor = (buyer) => {
    instance
      .post(`Common/get_itemcolor/${encodeURIComponent(buyer)}`)
      .then((res) => setItemColorData(res.data.res));

    setSelectedItemColor({ label: "", value: 0 });
  };

  const handleChangeSeason = (season) => {
    setBulkStyle("0");
    setStyleOption([]);

    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");

    setPOOption([]);

    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");

    setItemGMTData([]);
    setBulkSize("0");
    setSelectedItemGMT([]);

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/getStyleBuyerSeason/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    setBulkOrderGroup("0");
    setOrderGroupOption([]);

    setSelectedPO([]);
    setBulkPO("0");
    setPOOption([]);

    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");

    setItemGMTData([]);
    setBulkSize("0");
    setSelectedItemGMT([]);

    instance
      .post(`Common/GetDropDownOrderGroup/${
        encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => {
        var ordergroup = res.data.res;
        ordergroup.unshift({ value: 0, label: "-- All Order Group--" });

        setOrderGroupOption(ordergroup);
      });
    // setData([]);
  };

  const handleChangeStyleForOperation = (value) => {
    // setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => {
        var operation = res.data.res;
        operation.unshift({ value: 0, label: "All Operation" });
        setOperationValue(operation);
      });
  };

  const handleChangeOrderGroup = (styleValue, ordergroupValue, operation) => {
    setSelectedPO([]);
    setBulkPO("0");
    setItemGMTData([]);
    setBulkSize("0");
    setSelectedItemGMT([]);
    setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");

    instance
      .post(
        `Common/GetDropDownPOByStore/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                encodeURIComponent(styleValue)}/${
                  encodeURIComponent(ordergroupValue)}/${
                    encodeURIComponent(operation)}`
      )
      .then((res) => {
        // setPOOption(res.data.res)
        var po = res.data.res;
        po.unshift({ value: 0, label: "-- All Po--" });

        setPOOption(po);
      });
    // setData([]);
  };

  const handleChangeOrderPo = (
    styleValue,
    ordergroupValue,
    poVal,
    operation
  ) => {
    debugger;

    setSelectedModel([]);
    setBulkModel("0");
    instance
      .post(
        `Grn/get_gmt_size_for_model/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(styleValue)}/${
            ordergroupValue == "" ? 
            encodeURIComponent("0") :
            encodeURIComponent( ordergroupValue)}/${
              poVal == "" ?
              encodeURIComponent("0") : 
              encodeURIComponent(poVal)}/${
                operation == "" ? 
               encodeURIComponent("0"):
               encodeURIComponent(operation)}`
  )
      .then((res) => setModelOption(res.data.res));
    // setData([]);
  };

  const handleChangeOrderGMT = (
    seasonid,
    styleIdGrp,
    orderGpGrp,
    poValue,
    color,
    operation
  ) => {
    instance
      .post(
        `Common/GetDropDownGMTSizeByStore/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleIdGrp)}/${
                encodeURIComponent(orderGpGrp)}/${
                  encodeURIComponent(poValue)}/${
                    encodeURIComponent(color)}/${
          operation ? encodeURIComponent(operation) : encodeURIComponent("0")}`
      )
      .then((res) => {
        setItemGMTData(res.data.res);
      });
    setSelectedItemGMT([]);
  };

  //  seasonid,styleIdGrp,orderGpGrp, poValue, modelValue
  const getSizeList = () => {
    setSizeData([]);
    if (
      selectedBuyer.value != 0 &&
      selectedSeason.value != 0 &&
      bulkStyleLabel != "0" &&
      selectedItemGroup.value != 0 &&
      selectedItemCategory.value != 0 &&
      selectedItemColor.value != 0 &&
      selectedItemUOM.value != 0 &&
      selectedSupplier.value != 0 &&
      selectedItem.value != 0
    ) {
      instance
        .post(
          `Grn/Get_size_details_for_requirement/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                encodeURIComponent(bulkStyle)}/${
                  encodeURIComponent(bulkOrderGroup)}/${
                    encodeURIComponent(bulkPO)}/${
                      encodeURIComponent(bulkModel)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          result.forEach(function (item, i) {
            // if (item.uomname == selectedItemUOM.label, )
            result[i].uomname = selectedItemUOM.label;
            result[i].uomid = selectedItemUOM.value;
            result[i].itembrandname = selectedItemBrand.label;
            result[i].itembrandid = selectedItemBrand.value;
            result[i].consumption = consumption;
            result[i].wastage = wastage;
            result[i].requiredqty = wastage;
          });
          setSizeData(result);
        });
      setGmtSizeModalSetup(true);
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const handleChangeOrderQty = (
    seasonid,
    styleIdGrp,
    orderGpGrp,
    poValue,
    sizeid,
    model,
    operation
  ) => {
    debugger;
    instance
      .post(
        `Common/GetDropDownOrderQuantityByStore/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(styleIdGrp)}/${
              encodeURIComponent(orderGpGrp)}/${
                encodeURIComponent(poValue)}/${
                  encodeURIComponent(sizeid)}/${
                    encodeURIComponent(model)}/${
                      operation ? encodeURIComponent(operation)
                                  : encodeURIComponent("0")}`
      )
      .then((res) => {
        setOrderQty(res.data);
        console.log("Check-2" + res.data);
      });
  };

  const loadItemGroupOptions = () => {
    setSelectedItemGroup({ label: "", value: 0 });
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupData(res.data.res));
  };
  const loadItemCategoryOptions = (e) => {
    instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`).then((res) => {
      setItemCategoryData(res.data.res);
    });
    setItemData([]);
    setSelectedItemCategory({ label: "", value: 0 });
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
      fabricModel: "",
      r3Code: "",
    });
  };
  const loadItemOptions = (bulkStyle, e) => {
    debugger;
    if (e != 0) {
      instance
        .post(
          `Common/GetDropDownItemForStore/${
                encodeURIComponent(e)}/${
                  encodeURIComponent(selectedBuyer.value)}/${
                   encodeURIComponent(bulkStyle)}`
        )
        .then((res) => {
          setItemData(res.data.res);
          console.log("check" + res.data);
          setSelectedItem({
            label: "",
            value: 0,
            stcode: "",
            hscode: "",
            bitemcode: "",
            itemname: "",
            remarks: "",
            fabricModel: "",
            r3Code: "",
          });
        });
    }
  };

  const initialLoadOptions = () => {
    // instance.post(`Common/get_itemcolor`).then((res) => setItemColorData(res.data.res));
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
    instance
      .post("Common/GetDropDownItemUOM")
      .then((res) => setItemUOMData(res.data.res));

    setSelectedItemColor({ label: "", value: 0 });
    setSelectedSupplier({ label: "", value: 0 });
    setSelectedItemUOM({ label: "", value: 0 });
    setSelectedItemBrand({ label: "", value: 0 });
  };

  const loadBrandData = () => {
    debugger;
    instance.post("Common/GetDropDownItemBrand").then((res) => {
      var result = res.data.res;
      let itembrand = result.filter((res) => res.buyer_item == "Item");
      let buyerbrand = result.filter((res) => res.buyer_item == "Buyer");
      itembrand.unshift({ value: 0, label: "-- Item Brand--" });
      buyerbrand.unshift({ value: 0, label: "-- Buyer Brand--" });
      setItemBrandData(itembrand);
      setBuyerBrandData(buyerbrand);
      //    setItemBrandData()
    });
  };

  // const get_itemcolor=()=>{
  //     instance.post(`Common/get_itemcolor/${selectedBuyer.value}`).then((res) => setItemColorData(res.data.res));

  //     setSelectedItemColor({ label: "", value: 0 });

  // }
  var sizecolumns = [
    {
      title: "SL",
      field: "sl",
      hidden: "true",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Size",
      field: "SizeName",
    },

    {
      title: "Code",
      field: "code",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.size}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.code = e.target.value;
              setSizeData((data) => [...data]);
            }}
          />
        );
      },
    },

    {
      title: "UOM",
      field: "uomid",
      render: (props, olddata) => {
        return (
          <div className="col-md-12 ">
            <Controller
              render={({ onChange, value, label, name, ref }) => (
                <Select
                  styles={{
                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                  }}
                  options={itemUOMData}
                  onChange={
                    (val) =>
                      onChange(
                        (val.value, val.label),
                        setSelectedItemUOMModal({
                          label: val.label,
                          value: val.value,
                        }),
                        (props.uomid = val.value),
                        (props.uomname = val.label)
                      )

                    // setSelectedItemUOMModal({  label: e.label, value: e.value  });;
                    // onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                    //     selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                    //     selectedSupplier.value,e.value,consumption);
                  }
                  defaultValue={{
                    value: selectedItemUOM.value,
                    label: selectedItemUOM.label,
                  }}
                  value={{ value: props.uomid, label: props.uomname }}
                />
              )}
              name="unitid"
              control={control}
              ref={register({ required: true })}
            />
          </div>
        );
      },
    },

    {
      title: "Item Brand",
      field: "itembrandid",
      render: (props, olddata) => {
        return (
          <div className="col-md-12 ">
            <Controller
              render={({ onChange, value, label, name, ref }) => (
                <Select
                  styles={{
                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                  }}
                  options={itemBrandData}
                  onChange={(val) => {
                    onChange(
                      (val.value, val.label),
                      setSelectedItemBrand({
                        label: val.label,
                        value: val.value,
                      }),
                      (props.itembrandid = val.value),
                      (props.itembrandname = val.label)
                    );

                    // loadBrandData();
                    // setSelectedItemBrand({  label: e.label, value: e.value  });
                  }}
                  defaultValue={{
                    value: selectedItemBrand.value,
                    label: selectedItemBrand.label,
                  }}
                  value={{
                    value: props.itembrandid,
                    label: props.itembrandname,
                  }}
                />
              )}
              name="gmtsizeid"
              control={control}
              ref={register}
            />
          </div>
        );
      },
    },
    {
      title: "Item Size/Width",
      field: "itemsizeid",
      render: (props, olddata) => {
        return (
          <div className="col-md-12 ">
            <Controller
              render={({ onChange, value, label, name, ref }) => (
                <Select
                  styles={{
                    menu: (provided) => ({ ...provided, zIndex: 9999 }),
                  }}
                  options={itemSizeList}
                  onChange={(val) => {
                    onChange(
                      (val.value, val.label),
                      setSelectedItemSize({
                        label: val.label,
                        value: val.value,
                      }),
                      (props.itemsizeid = val.value),
                      (props.itemsizename = val.label),
                      (props.meter = val.itemId)
                    );

                    // loadBrandData();
                    // setSelectedItemBrand({  label: e.label, value: e.value  });
                  }}
                  defaultValue={{
                    value: selectedItemSize.value,
                    label: selectedItemSize.label,
                  }}
                  value={{ value: props.itemsizeid, label: props.itemsizename }}
                />
              )}
              name="gmtsizeid"
              control={control}
              ref={register}
            />
          </div>
        );
      },
    },

    {
      title: "Order Qty",
      field: "Qty",
    },
    {
      title: "Consumption",
      field: "consumption",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.consumption}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.consumption = e.target.value;
              setSizeData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Wastage",
      field: "wastage",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.wastage}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.wastage = e.target.value;
              setSizeData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Req. Qty",
      field: "requiredqty",
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle}
            //value={RoundValueFn((props.Qty * props.consumption)+((props.Qty* props.consumption)*(props.wastage/100)))}
            value={RoundValueFn(
              (props.Qty * props.consumption +
                props.Qty * props.consumption * (wastage / 100)) /
                parseInt(
                  props.meter == "" || props.meter == undefined
                    ? 1
                    : props.meter
                )
            )}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.requiredqty = e.target.value;
              setSizeData((data) => [...data]);
            }}
          />
        );
      },
    },
    {
      title: "Notes",
      field: "notes",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.size}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              props.size = e.target.value;
              setSizeData((data) => [...data]);
            }}
          />
        );
      },
    },
  ];

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Buyer",
      field: "buyername",
      width: "5%",
    },
    {
      title: "Season",
      field: "seasonname",
      width: "5%",
    },
    {
      title: "Style",
      field: "stylename",
      width: "5%",
    },
    {
      title: "Operation",
      field: "operation",
      width: "5%",
    },

    {
      title: "Order Group",
      field: "ordergroup",
      width: "5%",
    },
    {
      title: "PO",
      field: "pono",
      width: "5%",
    },
    {
      title: "Color/Model",
      field: "model",
      width: "5%",
    },

    {
      title: "Item Group",
      field: "itemgroupname",
      width: "5%",
    },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "5%",
    },
    {
      title: "Item",
      field: "itemname",
      width: "5%",
    },

    {
      title: "ST Code",
      field: "stcode",
      width: "5%",
    },
    {
      title: "HS Code",
      field: "hscode",
      width: "5%",
    },
    {
      title: "Item / PDM Code",
      field: "pdmcode",
      width: "5%",
    },

    {
      title: "Description",
      field: "itemdescription",
      width: "10%",
    },
    {
      title: "Item Color",
      field: "itemcolorname",
      width: "5%",
    },
    {
      title: "Supplier",
      field: "suppliername",
      width: "5%",
    },
    {
      title: "GMT Size",
      field: "itemgmtsizename",
      width: "5%",
    },
    {
      title: "Item Brand",
      field: "itembrandname",
      width: "5%",
    },
    {
      title: "Buyer Brand",
      field: "buyerbrandname",
      width: "5%",
    },
    {
      title: "Item Size/Width",
      field: "itemSizename",
      width: "5%",
    },

    {
      title: "UOM",
      field: "itemuomname",
      width: "5%",
    },
    {
      title: "Order Qty",
      field: "orderqty",
      width: "5%",
    },
    {
      title: "Consumption",
      field: "consumption",
      width: "5%",
    },
    {
      title: "Wst(%)",
      field: "wastage",
      width: "5%",
    },
    {
      title: "Required Quantity",
      field: "requiredqty",
      width: "5%",
    },
    {
      title: "Notes",
      field: "comments",
      width: "5%",
    },
  ];

  const resetForm = () => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedOperation({ label: "", value: 0 });
    setOperationValue([]);

    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");

    setOrderGroupOption([]);
    setSelectedOrderGroup([]);
    setBulkOrderGroup("0");

    setPOOption([]);
    setSelectedPO([]);
    setBulkPO("0");

    setItemGMTData([]);
    setBulkSize("0");
    setSelectedItemGMT([]);

    setModelOption([]);
    setBulkModel("0");
    setSelectedModel([]);

    setSelectedItemGroup({ label: "", value: 0 });
    setSelectedItemColor({ label: "", value: 0 });
    setSelectedSupplier({ label: "", value: 0 });
    setSelectedItemUOM({ label: "", value: 0 });

    setSelectedItemBrand({ label: "", value: 0 });
    setSelectedBuyerBrand({ label: "", value: 0 });

    setItemCategoryData([]);
    setSelectedItemCategory({ label: "", value: 0 });

    setItemData([]);
    setSelectedItem({
      label: "",
      value: 0,
      stcode: "",
      hscode: "",
      bitemcode: "",
      itemname: "",
      remarks: "",
      fabricModel: "",
      r3Code: "",
    });
    setOrderQty(0);
    setConsumption(0);
    setWastage(0);
    setCheckValidated(false);
    setData([]);
  };

  const loadItemSize = () => {
    return instance.post(`Grn/get_item_Size`).then((res) => {
      var result = res.data.res;

      result.unshift({ value: 0, label: "--Size--" });

      setItemSizeList(result);
    });
  };

  const addSizeToList = () => {
    debugger;
    var Sizelist = [];
    sizeData.forEach((element) => {
      if (element.tableData.checked == true) {
        Sizelist.push(element);
      }
    });

    setSelectedSizeList(Sizelist);
    setGmtSizeModalSetup(false);

    if (Sizelist.length > 0) {
      var listItem = [];
      Sizelist.forEach((element) => {
        if (element.uomid > 0 && element.consumption > 0)
          data.push({
            id: data.length + 1,
            buyerid: selectedBuyer.value,
            buyername: selectedBuyer.label,
            seasonid: selectedSeason.value,
            seasonname: selectedSeason.label,
            styleid: bulkStyle,
            stylename:
              bulkStyleLabel == "0" || bulkStyleLabel == ""
                ? "All Style"
                : bulkStyleLabel,
            operation:
              selectedOperation.label == "0" || selectedOperation.label == ""
                ? "All Operation"
                : selectedOperation.label,
            ordergroup:
              bulkOrderGroup == "0" || bulkOrderGroup == ""
                ? "All Group"
                : bulkOrderGroup,
            pono: bulkPO == "0" || bulkPO == "" ? "All PO" : bulkPO,
            model:
              bulkModel.toString() == "0" || bulkModel.toString() == ""
                ? "All Color/Model"
                : bulkModel.toString(),
            styleDetails:
              bulkStyleLabel == "0" || bulkStyleLabel == ""
                ? "All Style"
                : bulkStyleLabel,
            orderGroupDetails:
              bulkOrderGroup == "0" || bulkOrderGroup == ""
                ? "All Group"
                : bulkOrderGroup,
            poNoDetails: bulkPO == "0" || bulkPO == "" ? "All PO" : bulkPO,
            colorDetails:
              bulkModel.toString() == "0" || bulkModel.toString() == ""
                ? "All Color/Model"
                : bulkModel.toString(),
            itemgroupid: selectedItemGroup.value,
            itemgroupname: selectedItemGroup.label,
            itemcategoryid: selectedItemCategory.value,
            itemcategoryname: selectedItemCategory.label,
            itemid: selectedItem.value,
            itemname: selectedItem.itemname,
            stcode: selectedItem.stcode,
            hscode: selectedItem.hscode,
            pdmcode: selectedItem.bitemcode,
            itemdescription: selectedItem.remarks,
            itemcolorid: selectedItemColor.value,
            itemcolorname: selectedItemColor.label,
            supplierid: selectedSupplier.value,
            suppliername: selectedSupplier.label,
            itemuomid: element.uomid,
            itemuomname: element.uomname,
            itemgmtsizeid: element.SizeId.toString(),
            itemSizeId: element.itemsizeid,
            itemSizename: element.itemsizename.toString(),
            itemgmtsizename: element.SizeName,
            itembrandid: element.itembrandid,
            buyerbrandid: selectedBuyerBrand.value,
            buyerbrandname: selectedBuyerBrand.label,
            itembrandname: element.itembrandname,
            remarks: "",
            orderqty: element.Qty,
            consumption: element.consumption,
            wastage: element.wastage,
            requiredqty: RoundValueFn(
              (element.Qty * element.consumption +
                element.Qty * element.consumption * (element.wastage / 100)) /
                parseInt(
                  selectedItemSize.meter == "" ||
                    selectedItemSize.meter == undefined
                    ? 1
                    : selectedItemSize.meter
                )
            ),
            active: 1,
            comments: notes == null ? "" : notes,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
      });

      listItem = [];
      setSelectedSizeList([]);
    }
  };
  const postItemSize = () => {
    debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.itemsizename = itemSizeName;
    masterData.calculationparameter = calculationParameter;
    masterData.active = 1;
    masterData.remarks = "";
    var itemSize = masterData.itemsizename;
    var meter = masterData.calculationparameter;

    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (masterData.itemsizename != "") {
      instance
        .post("Grn/Str_ItemSize_Insert", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              loadItemSize();
              setSelectedItemSize({
                label: itemSize,
                value: parseInt(resl),
                meter: meter,
              });
              // changeMeasurement(MeasurementLabel);
              setItemSizeName(null);
              setCalculationParameter(null);
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () {
                setItemSizeModalSetup(false);
              }, 1000);
            } else {
              toast.error(`Data Already Exists!!!`);
              //toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };

  const addItemFn = () => {
    // if (Sizelist.length>0){
    //     var listItem = []
    //     Sizelist.forEach((element)=>{
    //         data.push({

    //             // setData( [{
    //                 id:data.length+1,
    //                 buyerid:selectedBuyer.value,
    //                 buyername:selectedBuyer.label,
    //                 seasonid:selectedSeason.value,
    //                 seasonname:selectedSeason.label,
    //                 styleid:bulkStyle,
    //                 // stylename:  BulkDataToStringFn(selectedStyle,"label"),
    //                 stylename:  bulkStyleLabel=='0' ||bulkStyleLabel == ''?'All Style': bulkStyleLabel,
    //                 ordergroup:bulkOrderGroup=='0' ||bulkOrderGroup == ''?'All Group': bulkOrderGroup,
    //                 pono: bulkPO=='0' ||bulkPO == ''?'All PO': bulkPO,
    //                 model:bulkModel.toString() =='0' ||bulkModel.toString() == ''?'All Color/Model': bulkModel.toString(),
    //                 styleDetails :  bulkStyleLabel=='0' ||bulkStyleLabel == ''?'All Style': bulkStyleLabel,
    //                 orderGroupDetails :bulkOrderGroup=='0' ||bulkOrderGroup == ''?'All Group': bulkOrderGroup,
    //                 poNoDetails : bulkPO=='0' ||bulkPO == ''?'All PO': bulkPO,
    //                 colorDetails:bulkModel.toString() =='0' ||bulkModel.toString() == ''?'All Color/Model': bulkModel.toString(),
    //                 itemgroupid:selectedItemGroup.value,
    //                 itemgroupname:selectedItemGroup.label,
    //                 itemcategoryid:selectedItemCategory.value,
    //                 itemcategoryname:selectedItemCategory.label,
    //                 itemid:selectedItem.value,
    //                 itemname:selectedItem.itemname,
    //                 stcode:selectedItem.stcode,
    //                 hscode:selectedItem.hscode,
    //                 pdmcode:selectedItem.bitemcode,
    //                 itemdescription:selectedItem.remarks,
    //                 itemcolorid:selectedItemColor.value,
    //                 itemcolorname:selectedItemColor.label,
    //                 supplierid:selectedSupplier.value,
    //                 suppliername:selectedSupplier.label,
    //                 itemuomid:element.uomid,
    //                 itemuomname:element.uomname,
    //                 // itemgmtsizeid:selectedItemGMT.value,
    //                 itemgmtsizeid: (element.SizeId).toString(),

    //                 // itemSizeId: selectedItemSize.value == undefined || selectedItemSize.value == ""?0:selectedItemSize.value,
    //                 // itemSizename: selectedItemSize.label,

    //                 itemSizeId: element.itemsizeid,
    //                 itemSizename: (element.itemsizename).toString(),

    //                 // itemgmtsizename:selectedItemGMT.label,
    //                 itemgmtsizename: element.SizeName,
    //                 itembrandid:  element.itembrandid,
    //                 buyerbrandid:selectedBuyerBrand.value,
    //                 buyerbrandname:selectedBuyerBrand.label,
    //                 itembrandname: element.itembrandname,
    //                 remarks:'',
    //                 orderqty: element.Qty,
    //                 consumption: element.consumption,
    //                  wastage: element.wastage,
    //                 // wastage:0,
    //                 requiredqty: RoundValueFn(((element.Qty*element.consumption)+((element.Qty*element.consumption)*(element.wastage/100))) /parseInt(selectedItemSize.meter =='' || selectedItemSize.meter == undefined?1:selectedItemSize.meter)),
    //                 // RoundValueFn(orderQty*(consumption+(wastage/100))),
    //                 active:1,
    //                 comments: notes == null?'':notes,
    //                 ssogno:0,
    //                 userid: globalValue.userid,
    //                 adloginid: globalValue.adloginid,
    //              })
    //     // }])

    //     })

    //     listItem = [];
    //     setSelectedSizeList([]);
    // }else{

    setData([
      ...data,
      {
        id: data.length + 1,
        buyerid: selectedBuyer.value,
        buyername: selectedBuyer.label,
        seasonid: selectedSeason.value,
        seasonname: selectedSeason.label,
        styleid: bulkStyle,
        stylename:
          bulkStyleLabel == "0" || bulkStyleLabel == ""
            ? "All Style"
            : bulkStyleLabel,
        operation:
          selectedOperation.label == "0" || selectedOperation.label == ""
            ? "All Operation"
            : selectedOperation.label,
        ordergroup:
          bulkOrderGroup == "0" || bulkOrderGroup == ""
            ? "All Group"
            : bulkOrderGroup,
        pono: bulkPO == "0" || bulkPO == "" ? "All PO" : bulkPO,
        model:
          bulkModel.toString() == "0" || bulkModel.toString() == ""
            ? "All Color/Model"
            : bulkModel.toString(),
        styleDetails:
          bulkStyleLabel == "0" || bulkStyleLabel == ""
            ? "All Style"
            : bulkStyleLabel,
        orderGroupDetails:
          bulkOrderGroup == "0" || bulkOrderGroup == ""
            ? "All Group"
            : bulkOrderGroup,
        poNoDetails: bulkPO == "0" || bulkPO == "" ? "All PO" : bulkPO,
        colorDetails:
          bulkModel.toString() == "0" || bulkModel.toString() == ""
            ? "All Color/Model"
            : bulkModel.toString(),
        itemgroupid: selectedItemGroup.value,
        itemgroupname: selectedItemGroup.label,
        itemcategoryid: selectedItemCategory.value,
        itemcategoryname: selectedItemCategory.label,
        itemid: selectedItem.value,
        itemname: selectedItem.itemname,
        stcode: selectedItem.stcode,
        hscode: selectedItem.hscode,
        pdmcode: selectedItem.bitemcode,
        itemdescription: selectedItem.remarks,
        itemcolorid: selectedItemColor.value,
        itemcolorname: selectedItemColor.label,
        supplierid: selectedSupplier.value,
        suppliername: selectedSupplier.label,
        itemuomid: selectedItemUOM.value,
        itemuomname: selectedItemUOM.label,

        itemgmtsizeid: bulkSize,
        itemSizeId:
          selectedItemSize.value == undefined || selectedItemSize.value == ""
            ? 0
            : selectedItemSize.value,
        itemSizename: selectedItemSize.label,

        itemgmtsizename:
          bulkSizeLabel == "" || bulkSizeLabel == undefined
            ? "All Size"
            : bulkSizeLabel,
        itembrandid: selectedItemBrand.value,
        buyerbrandid: selectedBuyerBrand.value,
        buyerbrandname: selectedBuyerBrand.label,
        itembrandname: selectedItemBrand.label,
        remarks: "",
        orderqty: orderQty,
        consumption: consumption,
        wastage: wastage,

        requiredqty: RoundValueFn(
          (orderQty * consumption + orderQty * consumption * (wastage / 100)) /
            parseInt(
              selectedItemSize.meter == "" ||
                selectedItemSize.meter == undefined
                ? 1
                : selectedItemSize.meter
            )
        ),

        active: 1,
        comments: notes == null ? "" : notes,
        ssogno: 0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      },
    ]);
  };
  // };

  const onChangeValidateFn = (
    buyerVal,
    seasonVal,
    itemGroupVal,
    itemCategoryVal,
    itemVal,
    itemColorVal,
    supplierVal,
    itemUOMVal,
    consumptionVal,
    style
  ) => {
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
    //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
    debugger;
    if (
      buyerVal > 0 &&
      seasonVal > 0 &&
      itemGroupVal > 0 &&
      itemCategoryVal > 0 &&
      itemVal > 0 &&
      itemColorVal > 0 &&
      supplierVal > 0 &&
      itemUOMVal > 0 &&
      orderQty > 0 &&
      (consumptionVal > 0 || selectedSizeList.length > 0) &&
      style != "0"
    ) {
      setCheckValidated(true);
    } else {
      setCheckValidated(false);
    }
  };

  const postSaveFn = () => {
    console.log(data);
    debugger;
    instance
      .post("RequirementSheet/AddUpdateRequirementSheet", data)
      .then((res) => {
        if (res.data == "Duplicate found") {
          toast.warning(res.data);
        } else {
          toast.success(res.data);
          setData([]);
          resetForm();
        }
      })
      .catch((error) => console.log(error));
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-row pl-2">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info pull-right"
                  style={{ height: "30px", paddingTop: "5px" }}
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  {" "}
                  <i className="fa fa-arrow-left"> </i> Back To List{" "}
                </button>
                <button
                  className="btn btn-primary"
                  onClick={addItemFn}
                  disabled={!checkValidated}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-plus-circle"></i> Add Item
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ height: "30px", paddingTop: "5px" }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PPMeetingStatusCreate;
