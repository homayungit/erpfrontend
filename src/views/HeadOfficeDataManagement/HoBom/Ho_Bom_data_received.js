import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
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

function Ho_Bom_data_received() {
  const { Id } = useParams();
  const { R3Code } = useParams();
  const { Color } = useParams();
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
  const [collectionTypeOption, setCollectionTypeOption] = useState([{ label: "Techpack", value: 1 }, { label: "Manual", value: 2 }]);
  const [selectedCollectionType, setSelectedCollectionType] = useState({ label: "", value: 0 });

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
  const [r3_model_color_code, setr3_model_color_code] = useState('');
  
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
  const [dataRequirementSheed, setDataRequirementSheed] = useState([]);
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
    getBomDataReceivedPending();
    // getBomDataForRequirementsheet();
  }, []);

  const loadGmtColor = (search) => {
    instance
      .post(`sample/get_allColor/${search}`)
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
      .post(`Common/Get_Brand_By_Buyer/${buyerId}`)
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
      .post(`RequirementSheet/Get_ordertype_for_requirement/${buyer}/${season}`)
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
      .post(`Common/buyerwiseseason/${buyer}`)
      .then((res) => setSeasonOption(res.data.res));
    loadColor(buyer);
    setData([]);
  };

  const loadColor = (buyer) => {
    instance
      .post(`Common/get_itemcolor/${buyer}`)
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
            `RequirementSheet/Get_style_for_requirement/${buyer}/${season}/${orderType}/${brand}`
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
          `RequirementSheet/Get_style_for_requirement/${buyer}/${season}/${orderType}/${brand}`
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
      .post(`Common/GetDropDownOrderGroup/${buyerid}/${seasonid}/${styleid}`)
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
        `RequirementSheet/get_operation_by_buyer_season_style_orderType/${buyerid}/${seasonid}/${orderType}/${styleid}`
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
        `RequirementSheet/get_po_by_style_or_ordergroup_for_store/${selectedBuyer.value}/${selectedSeason.value}/${styleValue}/${ordergroupValue}/${operation}/${orderType}`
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
          selectedBuyer.value
        }/${selectedSeason.value}/${styleValue}/${
          ordergroupValue == "" ? "0" : ordergroupValue
        }/${poVal == "" ? "0" : poVal}/${operation == "" ? "0" : operation}/${
          selectedOrderType.label ? selectedOrderType.label : "0"
        }/${selectedBrand.value ? selectedBrand.value : "0"}`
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
          selectedBuyer.value
        }/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}/${color}/${
          operation ? operation : "0"
        }/${selectedOrderType.label ? selectedOrderType.label : "0"}/${
          selectedBrand.value ? selectedBrand.value : "0"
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
          `Grn/Get_size_details_for_requirement/${selectedBuyer.value}/${selectedSeason.value}/${bulkStyle}/${bulkOrderGroup}/${bulkPO}/${bulkModel}/${orderType}/${brandid}`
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
          selectedBuyer.value
        }/${seasonid}/${styleIdGrp}/${orderGpGrp}/${poValue}/${sizeid}/${model}/${
          operation ? operation : "0"
        }/${ordertype ? ordertype : "0"}`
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
    instance.post(`Common/GetDropDownItemCategory/${e}`).then((res) => {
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
          `Common/GetDropDownItemForStore/${e}/${selectedBuyer.value}/${bulkStyle}`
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
      title: "Category Group",
      field: "itemgroup",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Category",
      field: "itemcategory",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Type",
      field: "itemtype",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Placement/Part",
      field: "placement",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Fab. Grid value/Color Name",
      field: "itemcolor",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "DSM Code",
      field: "dsmcode",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Name",
      field: "itemname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "itempdmcode",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Component/ Description",
      field: "itemdescription",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Consumption",
      field: "consumption",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "UOM",
      field: "uom",
      width: "200px",
      paddingLeft: "5px"
    },

    {
      title: "Size List",
      field: "gmtsize",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Comments/ Remarks",
      field: "remarks",
      width: "200px",
      paddingLeft: "5px"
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
    if(data[0].fbuyerid &&  data[0].yearid && data[0].fseasonid && data[0].styleid && (data[0].modelcolor || data[0].colorid))
    {
      var masterData = {};
      masterData.id = 0;
      masterData.bom_ref = data[0].bom_ref;
      masterData.bomid = data[0].bomid;
      masterData.buyerid = data[0].fbuyerid;
      masterData.brandid = data[0].fbrandid;
      masterData.yearid = data[0].yearid;
      masterData.seasonid = data[0].fseasonid;
      masterData.styleid = data[0].styleid;
      masterData.modelcolor = data[0].modelcolor;
      masterData.colorid = data[0].colorid;
      masterData.collectiontype = data[0].collectiontype;
      masterData.bomData = data;

      const master = { ...masterData, ...globalValue };

      // postSaveRequirementFn();
    instance
      .post("BomProcess/Ho_BOM_Row_Data_Receive", JSON.stringify(master))
      .then((res) => {
        if (res.data == "Duplicate found") {
          toast.warning("BOM Already accepted");
        } else {
          toast.success("Successfully Saved");

         
            
          var delayInMilliseconds = 1500;
           
          setTimeout(function () {
            setData([]);
            backToList();
            resetForm();
            window.close();
          }, delayInMilliseconds);

        }
      })
      .catch((error) => console.log(error));


      


    }else{
      toast.error("All required fields does not have value....")
    }
    
  };


  // const postSaveRequirementFn = () => {
  //   if(data[0].fbuyerid &&  data[0].yearid && data[0].fseasonid && data[0].styleid && (data[0].modelcolor || data[0].colorid))
  //   {
  //     var masterData = {};
  //     masterData.id = 0;
  //     masterData.bom_ref = data[0].bom_ref;
  //     masterData.bomid = data[0].bomid;
  //     masterData.buyerid = data[0].fbuyerid;
  //     masterData.brandid = data[0].fbrandid;
    
  //     masterData.seasonid = data[0].fseasonid;
  //     masterData.ordertype = data[0].ordertype;
  //     masterData.styleid = data[0].styleid;
  //     masterData.ordergroup = data[0].ordergroup;
  //     masterData.pono = data[0].pono;
  //     masterData.modelcolor = data[0].gmtcolor;
  //     masterData.styleno = data[0].style;
  //     masterData.itemgroupid = data[0].itemgroupid;
  //     masterData.bomData = dataRequirementSheed;

  //     const master = { ...masterData, ...globalValue };


  //   instance
  //     .post("BomProcess/Str_Ho_BOM_Row_Data_Receive_requirementsheet", JSON.stringify(master))
  //     .then((res) => {
  //       if (res.data == "Duplicate found") {
  //         toast.warning("BOM Already accepted");
  //       } else {
  //         // toast.success(res.data);

  //         setDataRequirementSheed([]);
            
  //         // var delayInMilliseconds = 1500;
           
  //         // setTimeout(function () {
  //         //   backToList();
  //         //   resetForm();
  //         //   window.close();
  //         // }, delayInMilliseconds);

  //       }
  //     })
  //     .catch((error) => console.log(error));


      


  //   }else{
  //     toast.error("All required fields does not have value....")
  //   }
    
  // };


  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  const getBomDataReceivedPending = () => {
   debugger
    instance
      .post(`BomProcess/get_bom_data_received_pending/${Id}/${R3Code}/${Color}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setSelectedColor({
          label: result[0].color,
          value: result[0].colorid,
        });
        setr3_model_color_code(result[0].model)

        setSelectedBuyer({
          label: result[0].fbuyer,
          value: result[0].fbuyerid,
        });
        setSelectedBrand({
          label: result[0].fbrand,
          value: result[0].fbrandid,
        });
        setSelectedSeason({
          label: result[0].fseason,
          value: result[0].fseasonid,
        });
        setSelectedOrderType({
          label: result[0].ordertype,
          value: result[0].ordertype,
        });
        setSelectedStyle({
          label: result[0].style,
          value: result[0].styleid,
        });
        setData(result);
      });
  };

  // const getBomDataForRequirementsheet = () => {
  //   debugger;
  //   instance
  //     .post(`BomProcess/get_bom_data_requirementsheet/${Id}`)
  //     .then((res) => {
  //       var result = JSON.parse(res.data.res);
  //       setDataRequirementSheed(result);
  //     });
  // };
 

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3 pb-0">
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
            <div className="form-group col-md-3 pb-0">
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
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Year:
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
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                           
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

            

            {/* <div className="form-group col-md-2">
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
            </div> */}

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style :
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          isMulti
                          isDisabled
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

                            
                             
                            } else {
                              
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

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">GMT. R3/Model/Color Code:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="r3_model_color_code"
                    value={r3_model_color_code}
   
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Gmt Color Name:</label>
                </div>
                <div className="col-md-8 ">
                <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="r3_model_color_code"
                    value={selectedColor.label}
                   
                  />
                </div>
              </div>
            </div>


            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Collection Type:</label>
                </div>
                <div className="col-md-8 ">
                <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="r3_model_color_code"
                    value={selectedCollectionType.label}
                   
                  />
                 


                </div>
              </div>
            </div>

          </div>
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
                   

                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "12px",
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
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                // editable={{
                //   onRowDelete: (deleteData) =>
                //     new Promise((resolve, reject) => {
                //       setTimeout(() => {
                //         handleRowDelete(deleteData, resolve);
                //         resolve();
                //       }, 700);
                //     }),
                // }}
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
export default Ho_Bom_data_received;
