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
require("./styles.css");

function CreateRequirementSheetEntry() {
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

  const [colorOption, setColorOption] = useState();
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [orderTypeOption, setOrderTypeOption] = useState([]);
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "",
    value: 0,
  });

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
    loadGmtColor("0");
  }, []);

  const loadGmtColor = (search) => {
    instance
      .post(`sample/get_allColor/${
        encodeURIComponent(search)}`)
      .then((res) => setColorOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadOrderType = (buyer, season) => {
    // setSelectedSeason({ label: "", value: 0 });
    setSelectedOrderType({ label: "", value: 0 });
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

    instance
      .post(`RequirementSheet/Get_ordertype_for_requirement/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setOrderTypeOption(res.data.res));
    // loadColor(buyer);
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

  const handleChangeSeason = (season, orderType, brand) => {
    debugger;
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

    if (buyer == 1) {
      if (orderType != "0") {
        instance
          .post(
            `RequirementSheet/Get_style_for_requirement/${
              encodeURIComponent(buyer)}/${
                encodeURIComponent(season)}/${
                  encodeURIComponent(orderType)}/${
                    encodeURIComponent(brand)}`
          )
          
          .then((res) => {
            var style = res.data.res;
            style.unshift({ value: 0, label: "All Style For Common Item" });
            setStyleOption(res.data.res);
          });
        setData([]);
      }
    } else {
      instance
        .post(
          `RequirementSheet/Get_style_for_requirement/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}/${
                encodeURIComponent(orderType)}/${
                  encodeURIComponent(brand)}`
        )
        .then((res) => {
          var style = res.data.res;
          style.unshift({ value: 0, label: "All Style For Common Item" });
          setStyleOption(res.data.res);
        });
      setData([]);
    }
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
    var orderType = selectedOrderType.label;
    var styleid = value;

    instance
      .post(
        `RequirementSheet/get_operation_by_buyer_season_style_orderType/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(orderType)}/${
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
    //  setModelOption([]);
    setSelectedModel([]);
    setBulkModel("0");
    var orderType = selectedOrderType.label ? selectedOrderType.label : "0";

    instance
      .post(
        `RequirementSheet/get_po_by_style_or_ordergroup_for_store/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(styleValue)}/${
                encodeURIComponent(ordergroupValue)}/${
                  encodeURIComponent(operation)}/${
                    encodeURIComponent(orderType)}`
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
        `RequirementSheet/get_gmt_size_for_requirementsheet/${
      encodeURIComponent( selectedBuyer.value)}/${
        encodeURIComponent(selectedSeason.value)}/${
          encodeURIComponent(styleValue)}/${
      ordergroupValue == "" ?
      encodeURIComponent( "0") : 
      encodeURIComponent(ordergroupValue)}/${
        poVal == "" ? 
    encodeURIComponent("0") : 
    encodeURIComponent(poVal)}/${
      operation == "" ? 
      encodeURIComponent("0") : 
      encodeURIComponent(operation)
    }/${
      encodeURIComponent("0")}/${
        selectedBrand.value ? 
        encodeURIComponent(selectedBrand.value) : 
          encodeURIComponent("0")}`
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
        `RequirementSheet/get_gmt_size_for_store_withorderType/${
          encodeURIComponent(selectedBuyer.value)
        }/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(styleIdGrp)}/${
              encodeURIComponent(orderGpGrp)}/${
                encodeURIComponent(poValue)}/${
                  encodeURIComponent(color)}/${
          operation ? 
          encodeURIComponent(operation) : 
            encodeURIComponent("0")
        }/${selectedOrderType.label ? 
          encodeURIComponent(selectedOrderType.label ): 
            encodeURIComponent("0")}/${
          selectedBrand.value ? 
          encodeURIComponent(selectedBrand.value) : 
            encodeURIComponent("0")
        }`
      )
      .then((res) => {
        setItemGMTData(res.data.res);
      });
    setSelectedItemGMT([]);
  };

  //  seasonid,styleIdGrp,orderGpGrp, poValue, modelValue
  const getSizeList = () => {
    var brandid = selectedBrand.value ? selectedBrand.value : "0";
    var orderType = selectedOrderType.label ? selectedOrderType.label : "0";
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
                  encodeURIComponent(bulkModel)}/${
                    encodeURIComponent(orderType)}/${
                      encodeURIComponent(brandid)}`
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
    operation,
    ordertype
  ) => {
    debugger;
    instance
      .post(
        `RequirementSheet/get_order_quantity_for_store_withorderType/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleIdGrp)}/${
                encodeURIComponent(orderGpGrp)}/${
                  encodeURIComponent(poValue)}/${
                    encodeURIComponent(sizeid)}/${
                      encodeURIComponent(model)}/${
          operation ? 
          encodeURIComponent(operation) : 
            encodeURIComponent("0")
        }/${ordertype ? 
          encodeURIComponent(ordertype) : 
            encodeURIComponent("0")}`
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
      title: "Brand",
      field: "brand",
      width: "5%",
    },
    {
      title: "Season",
      field: "seasonname",
      width: "5%",
    },
    {
      title: "Order Type",
      field: "ordertype",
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
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);

    setSelectedOrderType({ label: "", value: 0 });
    setOrderTypeOption([]);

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
    if (
      (bulkStyle != "0" || selectedItemGroup.value == 44) &&
      selectedItem.value
    ) {
      setData([
        ...data,
        {
          id: data.length + 1,
          buyerid: selectedBuyer.value,
          buyername: selectedBuyer.label,
          brand: selectedBrand.label,
          brandid: selectedBrand.value,
          seasonid: selectedSeason.value,
          seasonname: selectedSeason.label,
          ordertype: selectedOrderType.label,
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
            (orderQty * consumption +
              orderQty * consumption * (wastage / 100)) /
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
    } else {
      toast.error("Please Selected a style and item");
    }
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
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-2 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label required">Buyer:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                          handleChangeBuyer(e.value);
                          loadBrand(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                          onChangeValidateFn(
                            e.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value,
                            selectedSupplier.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        isDisabled={data.length > 0 && true}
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
            <div className="form-group col-md-2 pb-0">
              <div className="row p-0">
                <div className="col-md-4 text-right pb-0">
                  <label className="control-label">Brand:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={brandOption}
                        onChange={(e) => {
                          // handleChangeBuyer(e.value);
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                        isDisabled={data.length > 0 && true}
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            loadOrderType(selectedBuyer.value, e.value);
                            handleChangeSeason(
                              e.value,
                              "0",
                              selectedBrand.value
                            );
                            handleChangeOrderGMT(
                              e.value,
                              "0",
                              "0",
                              "0",
                              "0",
                              "0"
                            );
                            handleChangeOrderQty(
                              e.value,
                              "0",
                              "0",
                              "0",
                              "0",
                              "0",
                              "0",
                              "0"
                            );
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              selectedItemGroup.value,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value,
                              selectedSupplier.value,
                              selectedItemUOM.value,
                              consumption,
                              selectedStyle.value
                            );
                            setSelectedStyle([]);
                            setSelectedOrderGroup([]);
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  {selectedBuyer.value == 1 ? (
                    <label className="col-md-4  control-label required">
                      Order Type:
                    </label>
                  ) : (
                    <label className="col-md-4  control-label">
                      Order Type:
                    </label>
                  )}
                  {/* <label className="col-md-4  control-label">
                    Order Type:
                  </label> */}
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={orderTypeOption}
                          onChange={(e) => {
                            setSelectedOrderType({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeSeason(
                              selectedSeason.value,
                              e.label,
                              selectedBrand.value
                            );
                            handleChangeOrderGMT(
                              e.value,
                              "0",
                              "0",
                              "0",
                              "0",
                              "0"
                            );
                            handleChangeOrderQty(
                              selectedSeason.value,
                              "0",
                              "0",
                              "0",
                              "0",
                              "0",
                              "0",
                              e.label
                            );
                            onChangeValidateFn(
                              selectedBuyer.value,
                              e.value,
                              selectedItemGroup.value,
                              selectedItemCategory.value,
                              selectedItem.value,
                              selectedItemColor.value,
                              selectedSupplier.value,
                              selectedItemUOM.value,
                              consumption,
                              selectedStyle.value
                            );
                            setSelectedStyle([]);
                            setSelectedOrderGroup([]);
                          }}
                          value={{
                            value: selectedOrderType.value,
                            label: selectedOrderType.label,
                          }}
                          isDisabled={data.length > 0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-4">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-2  control-label required">
                    Style :
                  </label>
                  <div className="col-md-10 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          isMulti
                          // isDisabled={data.length>0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={styleOption ? styleOption : []}
                          value={selectedStyle}
                          components={animatedComponents}
                          styles={{
                            clearIndicator: ClearIndicatorStyles,
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 99999,
                            }),
                          }}
                          onChange={(e) => {
                            if (e) {
                              //  setSelectedItemCategory({label:"", value:0});

                              setSelectedStyle(e);
                              var styleGrp = BulkDataToStringFn(e, "value");
                              var styleGrpLbl = BulkDataToStringFn(e, "label");
                              loadItemOptions(
                                styleGrp,
                                selectedItemCategory.value
                              );
                              setBulkStyle(styleGrp);
                              setBulkStyleLabel(styleGrpLbl);

                              handleChangeStyle(styleGrp);
                              handleChangeOrderGroup(styleGrp, "0", "0");
                              handleChangeOrderPo(styleGrp, "0", "0", "0");
                              handleChangeOrderGMT(
                                selectedSeason.value,
                                styleGrp,
                                "0",
                                "0",
                                "0",
                                "0"
                              );
                              handleChangeOrderQty(
                                selectedSeason.value,
                                styleGrp,
                                "0",
                                "0",
                                "0",
                                "0",
                                "0",
                                selectedOrderType.label
                                  ? selectedOrderType.label
                                  : "0"
                              );
                              onChangeValidateFn(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedItemGroup.value,
                                selectedItemCategory.value,
                                selectedItem.value,
                                selectedItemColor.value,
                                selectedSupplier.value,
                                selectedItemUOM.value,
                                consumption,
                                styleGrp
                              );
                              setSelectedOrderGroup([]);
                              setSelectedPO([]);
                              setSelectedItemGMT([]);
                              handleChangeStyleForOperation(styleGrp);
                            } else {
                              // setSelectedItemCategory({label:"", value:0});
                              handleChangeOrderQty(
                                selectedSeason.value,
                                styleGrp == undefined ? "0" : styleGrp,
                                "0",
                                "0",
                                "0",
                                "0",
                                "0",
                                selectedOrderType.label
                                  ? selectedOrderType.label
                                  : "0"
                              );
                              onChangeValidateFn(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedItemGroup.value,
                                selectedItemCategory.value,
                                selectedItem.value,
                                selectedItemColor.value,
                                selectedSupplier.value,
                                selectedItemUOM.value,
                                consumption,
                                styleGrp == undefined ? "0" : styleGrp
                              );
                              setBulkStyle("0");
                              setSelectedStyle([]);
                              setSelectedOrderGroup([]);
                              setSelectedPO([]);
                              setSelectedItemGMT([]);
                              setSelectedModel([]);
                              setBulkModel("0");
                              setBulkStyleLabel("0");
                              handleChangeStyleForOperation("0");
                            }
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Operation:</label>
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
                            handleChangeOrderGroup(bulkStyle, "0", val.label),
                            handleChangeOrderPo(bulkStyle, "0", "0", val.label),
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              "0",
                              "0",
                              "0",
                              val.label
                            ),
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              "0",
                              "0",
                              "0",
                              "0",
                              val.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            ),
                            setSelectedOperation({
                              label: val.label,
                              value: val.value,
                            })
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

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Group:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="orderGroup"
                    render={() => (
                      <Select
                        isMulti
                        isClearable
                        // isDisabled={data.length>0 && true}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={orderGroupOption ? orderGroupOption : []}
                        value={selectedOrderGroup}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 99999,
                          }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedOrderGroup(e);
                            var orderGroupId = BulkDataToStringFn(e, "value");
                            setBulkOrderGroup(orderGroupId);
                            handleChangeOrderGroup(
                              bulkStyle,
                              orderGroupId,
                              selectedOperation.label
                            );
                            handleChangeOrderPo(
                              bulkStyle,
                              orderGroupId == "" ? "0" : orderGroupId,
                              "0",
                              selectedOperation.label
                            );
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              orderGroupId,
                              "0",
                              "0",
                              selectedOperation.label
                            );
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              orderGroupId,
                              "0",
                              "0",
                              "0",
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            setSelectedPO([]);
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              orderGroupId == undefined ? "0" : orderGroupId,
                              "0",
                              "0",
                              "0",
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              "0",
                              "0",
                              "0",
                              selectedOperation.label
                            );
                            handleChangeOrderGroup(
                              bulkStyle,
                              "0",
                              selectedOperation.label
                            );
                            setSelectedOrderGroup([]);
                            setSelectedPO([]);
                            setBulkOrderGroup("0");
                            setSelectedItemGMT([]);
                            setSelectedModel([]);
                            // setBulkModel("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">PO:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        // isDisabled={data.length>0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={pOOption ? pOOption : []}
                        value={selectedPO}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedPO(e);
                            var poVal = BulkDataToStringFn(e, "value");
                            setBulkPO(poVal);
                            handleChangeOrderPo(
                              bulkStyle,
                              bulkOrderGroup,
                              poVal,
                              selectedOperation.label
                            );
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              poVal,
                              "0",
                              selectedOperation.label
                            );
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              poVal,
                              "0",
                              "0",
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              poVal == undefined ? "0" : poVal,
                              "0",
                              "0",
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            handleChangeOrderPo(
                              bulkStyle,
                              bulkOrderGroup,
                              "0",
                              selectedOperation.label
                            );
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              "0",
                              "0",
                              selectedOperation.label
                            );
                            setSelectedPO([]);
                            setBulkPO("0");
                            setSelectedItemGMT([]);
                            setSelectedModel([]);
                            setBulkModel("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Color/Model:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        // isDisabled={data.length>0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={modelOption ? modelOption : []}
                        value={selectedModel}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            debugger;
                            setSelectedModel(e);
                            var modelVal = BulkDataToStringFnCustom(e, "label");
                            setBulkModel(modelVal);
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              modelVal,
                              selectedOperation.label
                            );
                            // handleChangeOrderGMT(selectedSeason.value,bulkStyle,bulkOrderGroup,poVal);
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              modelVal,
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            setSelectedItemGMT([]);
                          } else {
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              "0",
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            handleChangeOrderGMT(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              "0",
                              selectedOperation.label,
                              selectedOperation.label
                            );
                            setSelectedModel([]);
                            setBulkModel("0");
                            setSelectedItemGMT([]);
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Item Group:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemGroupData}
                        onChange={(e) => {
                          setSelectedItemGroup({
                            label: e.label,
                            value: e.value,
                          });
                          loadItemCategoryOptions(e.value);

                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            e.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value,
                            selectedSupplier.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedItemGroup.value,
                          label: selectedItemGroup.label,
                        }}
                      />
                    )}
                    name="itemgroupid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Item Category:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemCategoryData}
                        onChange={(e) => {
                          setSelectedItemCategory({
                            label: e.label,
                            value: e.value,
                          });
                          loadItemOptions(bulkStyle, e.value);
                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            e.value,
                            selectedItem.value,
                            selectedItemColor.value,
                            selectedSupplier.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedItemCategory.value,
                          label: selectedItemCategory.label,
                        }}
                      />
                    )}
                    name="itemcategoryid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Item/PDM Code:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemData}
                        onChange={(e) => {
                          setSelectedItem({
                            label: e.label,
                            value: e.value,
                            stcode: e.stcode,
                            hscode: e.hscode,
                            bitemcode: e.bitemcode,
                            itemname: e.itemname,
                            remarks: e.remarks,
                            fabricModel: e.fabricModel,
                            r3Code: e.r3Code,
                          });
                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            e.value,
                            selectedItemColor.value,
                            selectedSupplier.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedItem.value,
                          label: selectedItem.label,
                        }}
                      />
                    )}
                    name="itemid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Description:</label>
                </div>
                <div className="col-md-8 ">
                  <textarea
                    autocomplete="off"
                    type="text"
                    textA
                    style={inputStyle}
                    name="requiredqty"
                    value={selectedItem.remarks}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Fabric Mode:</label>
                </div>
                <div className="col-md-8 ">
                  <textarea
                    autocomplete="off"
                    type="text"
                    textA
                    style={inputStyle}
                    name="requiredqty"
                    value={selectedItem.fabricModel}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">R3 Code:</label>
                </div>
                <div className="col-md-8 ">
                  <textarea
                    autocomplete="off"
                    type="text"
                    textA
                    style={inputStyle}
                    name="requiredqty"
                    value={selectedItem.r3Code}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Item Color:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemColorData}
                        onChange={(e) => {
                          loadColor(selectedBuyer.value);
                          setSelectedItemColor({
                            label: e.label,
                            value: e.value,
                          });
                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            e.value,
                            selectedSupplier.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedItemColor.value,
                          label: selectedItemColor.label,
                        }}
                      />
                    )}
                    name="itemcolorid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Supplier:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={supplierData}
                        onChange={(e) => {
                          setSelectedSupplier({
                            label: e.label,
                            value: e.value,
                          });
                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value,
                            e.value,
                            selectedItemUOM.value,
                            consumption,
                            selectedStyle.value
                          );
                        }}
                        value={{
                          value: selectedSupplier.value,
                          label: selectedSupplier.label,
                        }}
                      />
                    )}
                    name="supplierid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2" title="Unit of Measurement">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">UOM:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemUOMData}
                        onChange={(e) => {
                          setSelectedItemUOM({
                            label: e.label,
                            value: e.value,
                          });
                          onChangeValidateFn(
                            selectedBuyer.value,
                            selectedSeason.value,
                            selectedItemGroup.value,
                            selectedItemCategory.value,
                            selectedItem.value,
                            selectedItemColor.value,
                            selectedSupplier.value,
                            e.value,
                            consumption,
                            selectedStyle.value
                          );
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

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">GMT Size:</label>
                </div>
                <div className="col-md-5">
                  <Controller
                    control={control}
                    name="pono"
                    render={() => (
                      <Select
                        isMulti
                        // isDisabled={data.length>0 && true}
                        isClearable
                        className="basic-multi-select"
                        classNamePrefix="select"
                        options={itemGMTData ? itemGMTData : []}
                        value={selectedItemGMT}
                        components={animatedComponents}
                        styles={{
                          clearIndicator: ClearIndicatorStyles,
                          menu: (provided) => ({ ...provided, zIndex: 99999 }),
                        }}
                        onChange={(e) => {
                          if (e) {
                            setSelectedItemGMT(e);
                            var sizVal = BulkDataToStringFn(e, "value");
                            var sizValLbl = BulkDataToStringFnLabel(e, "label");
                            setBulkSize(sizVal);
                            setBulkSizeLabel(sizValLbl);
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              sizVal,
                              bulkModel,
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                          } else {
                            handleChangeOrderQty(
                              selectedSeason.value,
                              bulkStyle,
                              bulkOrderGroup,
                              bulkPO,
                              sizVal == undefined ? "0" : sizVal,
                              bulkModel,
                              selectedOperation.label,
                              selectedOrderType.label
                                ? selectedOrderType.label
                                : "0"
                            );
                            setSelectedItemGMT([]);
                            setBulkSize("0");
                            setBulkSizeLabel("0");
                          }
                        }}
                      />
                    )}
                    ref={register}
                  />
                </div>
                <div
                  style={{ paddingLeft: "0px", marginLeft: "-15PX" }}
                  className="col-lg-3"
                >
                  <button
                    className="btn btn-info"
                    onClick={(e) => {
                      getSizeList();
                    }}
                  >
                    {" "}
                    <i className="fa fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* { selectedItemGroup.value==2 &&( */}

            <div className="form-group col-md-2" title="Garments Size">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Size/Width:</label>
                </div>
                <div className="col-md-5 ">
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
                        options={itemSizeList ? itemSizeList : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setSelectedItemSize({
                              label: val.label,
                              value: val.value,
                              meter: val.itemId,
                            }),

                            setMeter()
                          )
                        }
                        value={{
                          label: selectedItemSize.label,
                          value: selectedItemSize.value,
                        }}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                  />
                </div>
                <div
                  style={{ paddingLeft: "0px", marginLeft: "-15PX" }}
                  className="col-lg-3"
                >
                  <button
                    className="btn btn-info"
                    onClick={(e) => {
                      setItemSizeModalSetup(true);
                    }}
                  >
                    {" "}
                    <i className="fa fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* ) } */}

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer Brand:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerBrandData}
                        onChange={(e) => {
                          loadBrandData();
                          setSelectedBuyerBrand({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedBuyerBrand.value,
                          label: selectedBuyerBrand.label,
                        }}
                      />
                    )}
                    name="gmtsizeid"
                    control={control}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Item Brand:</label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemBrandData}
                        onChange={(e) => {
                          loadBrandData();
                          setSelectedItemBrand({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedItemBrand.value,
                          label: selectedItemBrand.label,
                        }}
                      />
                    )}
                    name="gmtsizeid"
                    control={control}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Order Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="orderqty"
                    min="0"
                    step="1"
                    value={orderQty}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Consumption:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="consumption"
                    min="0"
                    step="1"
                    value={consumption}
                    onChange={(e) => {
                      setConsumption(parseFloat(e.target.value));
                      onChangeValidateFn(
                        selectedBuyer.value,
                        selectedSeason.value,
                        selectedItemGroup.value,
                        selectedItemCategory.value,
                        selectedItem.value,
                        selectedItemColor.value,
                        selectedSupplier.value,
                        selectedItemUOM.value,
                        parseFloat(e.target.value),
                        selectedStyle.value
                      );
                    }}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Wastage (%):</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="wastage"
                    min="0"
                    step="1"
                    value={wastage}
                    onChange={(e) => {
                      setWastage(parseFloat(e.target.value));
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Required Quantity:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    autocomplete="off"
                    type="number"
                    style={inputStyle}
                    name="requiredqty"
                    min="0"
                    step="1"
                    // value={ RoundValueFn((orderQty*(consumption+(wastage/100)))/parseInt(selectedItemSize.meter =='' || selectedItemSize.meter == undefined?1:selectedItemSize.meter))}
                    value={RoundValueFn(
                      (orderQty * consumption +
                        orderQty * consumption * (wastage / 100)) /
                        parseInt(
                          selectedItemSize.meter == "" ||
                            selectedItemSize.meter == undefined
                            ? 1
                            : selectedItemSize.meter
                        )
                    )}
                    ref={register}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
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

            {/* <div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Notes:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <textarea  autocomplete="off"
                                        type="text"
                                        textA
                                        style={inputStyle}
                                        name="notes"                                      
                                        value={notes}
                                        onChange={(e) => { 
                                            setNotes(e.target.value); 
                                        }}

                                        ref={register}
                                        
                                    />
                                </div>
                            </div>
                        </div> */}
          </div>

          {/* <div className="form-row">
          <div className="form-group col-md-12">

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
          </div> */}
          {/* <div className="form-row pt-2">  

                    <div className="form-group col-md-12">
                    <div className="pull-right">
            <button type="button" onClick={backToList} className="btn btn-info pull-right" style={{ height:"30px",paddingTop:"5px" }} data-toggle="tooltip" data-placement="Back" title="Close" > <i className="fa fa-arrow-left"> </i> Back To List </button>
            <button className="btn btn-primary" onClick={addItemFn} disabled={!checkValidated}  style={{ height:"30px",paddingTop:"5px" }} > {" "} <i className="fa fa-plus-circle"></i> Add Item</button>                                    
            <button className="btn btn-danger" onClick={resetForm} style={{ height: "30px", paddingTop:"5px" }}> <i className="fa fa-repeat"> </i> Reset</button>
            </div> 
   
                        </div> 

                    </div> */}
        </div>
      </div>
      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Detail List"}
                icons={tableIcons}
                data={data}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,

                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",

                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: 25,
                    width: 5,
                    padding: 2,
                    textAlign: "center",
                  },
                  rowStyle: {
                    // fontSize: "13px",
                    // border: "none",
                    height: 25,
                    padding: 2,
                  },
                  width: "600px",
                  maxBodyHeight: "2000px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-12">
                  {/* <button type="button" onClick={backToList} className="btn btn-info pull-right" data-toggle="tooltip" data-placement="Back" title="Close" > <i className="fa fa-arrow-left"> </i> Back To List </button> */}
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postSaveFn}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <React.Fragment>
        <Modal
          show={itemSizeModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setItemSizeModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Item Size Setup</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Size Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      id="Length"
                      name="Length"
                      placeholder="Size Name"
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setItemSizeName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Meter:</label>
                      <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="number"
                          id="Width"
                          style={inputStyle}
                          name="Width"
                          placeholder="meter"
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setCalculationParameter(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={postItemSize}>
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setItemSizeModalSetup(false)}
            >
              Close
            </Button>

            <Button
              variant="danger"
              //  onClick={resetMeasurementForm}
            >
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>

      <React.Fragment>
        <Modal
          show={gmtSizeModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setGmtSizeModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Gmt Size Select</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={sizecolumns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={sizeData}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  localization={{
                    toolbar: {
                      exportCSVName: "Export Excel",
                      exportPDFName: "Export PDF",
                    },
                  }}
                  options={{
                    selection: true,
                    showTitle: false,
                    toolbar: false,
                    search: false,
                    paging: false,

                    headerStyle: {
                      position: "static",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",

                      height: 10,
                      width: 10,
                      fontSize: "12px",
                      overflow: "hidden",
                      textAlign: "center",
                    },
                    cellStyle: {
                      color: "#000000",
                      height: 25,
                      width: 5,
                      padding: 2,
                      textAlign: "center",
                    },
                    rowStyle: {
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "2000px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" onClick={addSizeToList}>
              Add to List
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setGmtSizeModalSetup(false)}
            >
              Close
            </Button>

            <Button variant="danger">Reset</Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default CreateRequirementSheetEntry;
