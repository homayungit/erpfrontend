import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {BulkDataToStringFn, RoundValueFn} from "src/CommonFunction";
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
import { Hidden } from "@material-ui/core";
import $ from "jquery";


function GsmAndShrinkageCreate() {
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

    const [seasonOption, setSeasonOption] = useState(null);
    const [selectedSeason, setSelectedSeason] = useState({  label: "", value: 0});

    const [styleOption, setStyleOption] = useState(null);
    const [selectedStyle, setSelectedStyle] = useState([]);
    const [bulkStyle, setBulkStyle] = useState("0");

    const [orderGroupOption, setOrderGroupOption] = useState(null);
    const [selectedOrderGroup, setSelectedOrderGroup] = useState([]);
    const [bulkOrderGroup, setBulkOrderGroup] = useState("0");
    
    const [pOOption, setPOOption] = useState();
    const [selectedPO, setSelectedPO] = useState([]);
    const [bulkPO, setBulkPO] = useState("0");

    const [itemGroupData,setItemGroupData]=useState([]);
    const [selectedItemGroup, setSelectedItemGroup] = useState({label: "", value: 0});

    //second part

    const [itemCategoryData,setItemCategoryData]=useState([]);
    const [selectedItemCategory, setSelectedItemCategory] = useState({label: "", value: 0});

    const [itemData,setItemData]=useState([]);
    const [selectedItem, setSelectedItem] = useState({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});

    const [itemColorData,setItemColorData]=useState([]);
    const [selectedItemColor, setSelectedItemColor] = useState({label: "", value: 0});

    const [supplierData,setSupplierData]=useState([]);
    const [selectedSupplier, setSelectedSupplier] = useState({label: "", value: 0});

    const [itemUOMData,setItemUOMData]=useState([]);
    const [selectedItemUOM, setSelectedItemUOM] = useState({label: "", value: 0});

    const [itemGMTData,setItemGMTData]=useState([]);
    const [selectedItemGMT, setSelectedItemGMT] = useState({label: "", value: 0});

    const [itemBrandData,setItemBrandData]=useState([]);
    const [selectedItemBrand, setSelectedItemBrand] = useState({label: "", value: 0});

    const [orderQty, setOrderQty] = useState(null);
    const [consumption, setConsumption] = useState(0);
    const [wastage, setWastage] = useState(0);
    const [checkValidated, setCheckValidated] = useState(false);

    const [data, setData] = useState([]);

    useEffect(() => {
      loadBuyerOptions();
      loadItemGroupOptions(); 
      initialLoadOptions();
      onChangeValidateFn();
  
    }, []);

    const loadBuyerOptions = () => {
       instance.post("Common/GetDropDownBuyer").then((res) => setBuyerOption(res.data.res));
    };

    const handleChangeBuyer = (value) => {
        setSelectedStyle([]);
        setStyleOption(null);      
        setSelectedOrderGroup([]);
        setOrderGroupOption(null);
        setSelectedPO([]);
        setPOOption(null);
        var buyer = value;
        instance.post(`Common/buyerwiseseason/${
            encodeURIComponent(buyer)}`).then((res) => setSeasonOption(res.data.res));
    };

    const handleChangeSeason = (season) => {
      setSelectedOrderGroup([]);
      setOrderGroupOption(null);
      setSelectedPO([]);
      setPOOption(null);
        var buyer = selectedBuyer.value;
        var season = season;
        instance.post(`Common/getStyleBuyerSeason/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}`).then((res) => setStyleOption(res.data.res));
    };

    const handleChangeStyle = (value) => {
        var buyerid = selectedBuyer.value;
        var seasonid = selectedSeason.value;
        var styleid = value;

        instance.post(`Common/GetDropDownOrderGroup/${
            encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`)
              .then((res) => setOrderGroupOption(res.data.res));
    };

    const handleChangeOrderGroup = (styleValue,ordergroupValue) => {
        instance.post(`Common/GetDropDownPOByStore/${
            encodeURIComponent(selectedBuyer.value)}/${
                encodeURIComponent(selectedSeason.value)}/${
                  encodeURIComponent(styleValue)}/${
                    encodeURIComponent(ordergroupValue)}`
            ).then((res) => setPOOption(res.data.res));
    };

    const handleChangeOrderQty = (seasonid,styleIdGrp,orderGpGrp, poValue) => {
         instance.post(`Common/GetDropDownOrderQuantityByStore/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(seasonid)}/${
                        encodeURIComponent(styleIdGrp)}/${
                            encodeURIComponent(orderGpGrp)}/${
                                encodeURIComponent(poValue)}`
            ).then((res) => setOrderQty(res.data));
         instance.post(`Common/GetDropDownGMTSizeByStore/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(seasonid)}/${
                        encodeURIComponent(styleIdGrp)}/${
                            encodeURIComponent(orderGpGrp)}/${
                                encodeURIComponent(poValue)}`
            ).then((res) => setItemGMTData(res.data.res));
         setSelectedItemGMT({ label: "", value: 0 });
     };
 
    const loadItemGroupOptions = () => {
      instance.post("Common/GetDropDownItemGroup").then((res) => setItemGroupData(res.data.res));
    };
    const loadItemCategoryOptions = (e) => {
        instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`).then((res) => { setItemCategoryData(res.data.res); });     
        setItemData([]);
        setSelectedItemCategory({ label: "", value: 0 });
        setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});
    };
    const loadItemOptions = (e) => {
      instance.post(`Common/GetDropDownItemForStore/${encodeURIComponent(e)}`).then((res) => setItemData(res.data.res));
      setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});
    };

    const initialLoadOptions=()=>{
        instance.post("Common/GetDropDownLayCutFabricColor").then((res) => setItemColorData(res.data.res)); 
        instance.post("Common/GetDropDownItemSupplier").then((res) => setSupplierData(res.data.res));
        instance.post("Common/GetDropDownItemUOM").then((res) => setItemUOMData(res.data.res)); 
        instance.post("Common/GetDropDownItemBrand").then((res) => setItemBrandData(res.data.res)); 
    }

    var columns = [
        {
            title: "SL",
            field: "sl",
            render: (rowData) =>
                rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
        },
        {
            title: "Item Group",
            field: "itemgroupname",
        },
        {
            title: "Item Category",
            field: "itemcategoryname",
        },
        {
            title: "Item",
            field: "itemname",
        },

        {
            title: "ST Code",
            field: "stcode",
        },
        {
            title: "HS Code",
            field: "hscode",
        },
        {
            title: "Item / PDM Code",
            field: "pdmcode",
        },

        {
            title: "Description",
            field: "itemdescription",
        },
        {
            title: "Supplier",
            field: "suppliername",
        },
        {
            title: "Item Color",
            field: "itemcolorname",
        },
        {
            title: "GMT Color",
            field: "itemgmtsizename",
        },
        {
            title: "UOM",
            field: "itemuomname",
        },
        {
            title: "Order Qty",
            field: "orderqty",
        },
        {
            title: "Consumption",
            field: "consumption",

        },
        {
            title: "Wst(%)",
            field: "wastage",

        },
        {
            title: "Required Quantity",
            field: "requiredqty",

        }
       

    ];

    const resetForm = () => {
      setSelectedBuyer({ label: "", value: 0 });
        setSeasonOption(null);
        setSelectedSeason({ label: "", value: 0 });

        setStyleOption([]);
        setSelectedStyle(null);

        setOrderGroupOption([]);
        setSelectedOrderGroup(null);

        setPOOption([]);
        setSelectedPO(null);
        
        setSelectedItemGroup({ label: "", value: 0 });
        setSelectedItemColor({ label: "", value: 0 });
        setSelectedSupplier({ label: "", value: 0 });
        setSelectedItemUOM({ label: "", value: 0 });
        setSelectedItemGMT({ label: "", value: 0 });
        setSelectedItemBrand({ label: "", value: 0 });
        
        setItemCategoryData([]);
        setSelectedItemCategory({ label: "", value: 0 });
        
        setItemData([]);
        setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});
        setOrderQty(0);
        setConsumption(0);
        setWastage(0);
        setCheckValidated(false);
    };
 const addItemFn=()=>{
    setData([...data, {
        id:data.length+1,
        buyerid:selectedBuyer.value,
        buyername:selectedBuyer.label,
        seasonid:selectedSeason.value,
        seasonname:selectedSeason.label,
        styleid:bulkStyle,
        stylename:BulkDataToStringFn(selectedPO,"label"),
        ordergroup:bulkOrderGroup,
        pono:bulkPO,
        itemgroupid:selectedItemGroup.value,
        itemgroupname:selectedItemGroup.label,
        itemcategoryid:selectedItemCategory.value,
        itemcategoryname:selectedItemCategory.label,
        itemid:selectedItem.value,
        itemname:selectedItem.itemname,
        stcode:selectedItem.stcode,
        hscode:selectedItem.hscode,
        pdmcode:selectedItem.bitemcode,
        itemdescription:selectedItem.remarks,
        itemcolorid:selectedItemColor.value,
        itemcolorname:selectedItemColor.label,
        supplierid:selectedSupplier.value,
        suppliername:selectedSupplier.label,
        itemuomid:selectedItemUOM.value,
        itemuomname:selectedItemUOM.label,
        itemgmtsizeid:selectedItemGMT.value,
        itemgmtsizename:selectedItemGMT.label,
        itembrandid:selectedItemBrand.value,
        itembrandname:selectedItemBrand.label,
        remarks:'',
        orderqty:orderQty,
        consumption:consumption,
        wastage:wastage,
        requiredqty:RoundValueFn(orderQty*(consumption+(wastage/100))),
        active:1,
        ssogno:0,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
    }]);
    setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});
    setCheckValidated(false);
    //setConsumption(0);

 };

const onChangeValidateFn=(buyerVal,seasonVal,itemGroupVal,itemCategoryVal,itemVal,itemColorVal,supplierVal,itemUOMVal,consumptionVal)=>{
    //console.log(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
        //selectedSupplier.value,selectedItemUOM.value,orderQty,consumption)
    if(buyerVal>0 && seasonVal>0 && itemGroupVal>0 && itemCategoryVal>0
        && itemVal>0 && itemColorVal>0 && supplierVal>0 && itemUOMVal>0
        && orderQty>0 && consumptionVal>0) {  setCheckValidated(true);  }
    else  {  setCheckValidated(false);  }
};

const postSaveFn=()=>{
    console.log(data);
    //debugger;
     instance.post("RequirementSheet/AddUpdateRequirementSheet", data)
      .then((res) =>  res.data == "Created" ? toast.success(res.data) : toast.warning(res.data), setData([]))
      .catch((error) => console.log(error));
};


    return (
        <>
            <ToastLoad />
            <div className="card">
                <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                        <div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerOption}
                                                    onChange={(e) => {
                                                                handleChangeBuyer(e.value);
                                                                setSelectedBuyer({  label: e.label, value: e.value  });
                                                                onChangeValidateFn(e.value,selectedSeason.value,selectedItemGroup.value,
                                                                    selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                                    selectedSupplier.value,selectedItemUOM.value,consumption);
                                                            }}
                                                    value={{ value: selectedBuyer.value, label: selectedBuyer.label}}
                                                    isDisabled={data.length>0 && true}
                                                    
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
                                            render={()=> (
                                                    <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 })}}
                                                        options={seasonOption}
                                                        onChange={(e) =>  {
                                                                    setSelectedSeason({ label: e.label,  value: e.value });
                                                                    handleChangeSeason(e.value);
                                                                    handleChangeOrderQty(e.value,"0","0","0");
                                                                    onChangeValidateFn(selectedBuyer.value,e.value,selectedItemGroup.value,
                                                                        selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                                        selectedSupplier.value,selectedItemUOM.value,consumption);
                                                                }}
                                                        value={{ value: selectedSeason.value, label: selectedSeason.label }}
                                                        isDisabled={data.length>0 && true}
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
                                    <label className="col-md-4  control-label">
                                        Style :
                                    </label>
                                    <div className="col-md-8 ">
                                        <Controller 
                                            control={control}
                                            name="styleId"
                                            render={()=> (
                                                <Select isMulti
                                                isDisabled={data.length>0 && true}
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
                                                                setSelectedStyle(e);
                                                                var styleGrp = BulkDataToStringFn(e,"value");
                                                                setBulkStyle(styleGrp);
                                                                handleChangeStyle(styleGrp);
                                                                handleChangeOrderGroup(styleGrp,bulkOrderGroup);
                                                                handleChangeOrderQty(selectedSeason.value,styleGrp,bulkOrderGroup,bulkPO);
                                                                } else {
                                                                setSelectedStyle([]);
                                                                setBulkStyle("0");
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
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Order Group:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        control={control}
                                        name="orderGroup"
                                        render={()=> (
                                                <Select isMulti
                                                        isClearable
                                                        isDisabled={data.length>0 && true}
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
                                                                            var orderGroupId = BulkDataToStringFn(e,"value");
                                                                            setBulkOrderGroup(orderGroupId);
                                                                            handleChangeOrderGroup(bulkStyle,orderGroupId);
                                                                            handleChangeOrderQty(selectedSeason.value,bulkStyle,orderGroupId,bulkPO);
                                                                            } else {
                                                                            setSelectedOrderGroup([]);
                                                                            setBulkOrderGroup("0");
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
                                        render={()=> (
                                            <Select isMulti
                                            isDisabled={data.length>0 && true}
                                                isClearable
                                                className="basic-multi-select"
                                                classNamePrefix="select"
                                                options={pOOption ? pOOption : []}
                                                value={selectedPO}
                                                components={animatedComponents}
                                                styles={{ 
                                                            clearIndicator: ClearIndicatorStyles,
                                                            menu: (provided) => ({  ...provided, zIndex: 99999 })
                                                        }}
                                                onChange={(e) => {
                                                                    if (e) {
                                                                        setSelectedPO(e);
                                                                        var poVal =  BulkDataToStringFn(e,"value");
                                                                        setBulkPO(poVal);
                                                                        handleChangeOrderQty(selectedSeason.value,bulkStyle,bulkOrderGroup,poVal);
                                                                    } 
                                                                    else {
                                                                         setSelectedPO([]);
                                                                        setBulkPO("0"); 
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
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemGroupData}
                                                    onChange={(e) => { 
                                                        setSelectedItemGroup({  label: e.label, value: e.value  });
                                                        loadItemCategoryOptions(e.value);                                                        
                                                        onChangeValidateFn(selectedBuyer.value,selectedSeason.value,e.value,
                                                            selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                            selectedSupplier.value,selectedItemUOM.value,consumption);
                                                     }}
                                                    value={{ value: selectedItemGroup.value, label: selectedItemGroup.label}}
                                                />
                                            )}
                                        name="itemgroupid"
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
                <div className="card-body" style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}>
                    <div className="form-row">
                        
                        <div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Item Category:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                                <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                        options={itemCategoryData}
                                                        onChange={(e) => { 
                                                            setSelectedItemCategory({  label: e.label, value: e.value  });
                                                            loadItemOptions(e.value);                                                        
                                                            onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                                e.value,selectedItem.value,selectedItemColor.value,
                                                                selectedSupplier.value,selectedItemUOM.value,consumption);
                                                        }}
                                                        value={{ value: selectedItemCategory.value, label: selectedItemCategory.label}}
                                                />
                                            )}
                                        name="itemcategoryid"
                                        control={control}
                                        ref={register({ required: true })}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Item:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemData}
                                                    onChange={(e) => { 
                                                        setSelectedItem({  label: e.label, value: e.value, stcode:e.stcode, hscode:e.hscode, bitemcode:e.bitemcode, itemname:e.itemname, remarks:e.remarks});                                                      
                                                        onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                            selectedItemCategory.value,e.value,selectedItemColor.value,
                                                            selectedSupplier.value,selectedItemUOM.value,consumption);
                                                    }}
                                                    value={{ value: selectedItem.value, label: selectedItem.label}}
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
                                    <label className="control-label required">Item Color:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemColorData}
                                                    onChange={(e) => { 
                                                        setSelectedItemColor({  label: e.label, value: e.value  });;                                                        
                                                        onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                            selectedItemCategory.value,selectedItem.value,e.value,
                                                            selectedSupplier.value,selectedItemUOM.value,consumption);
                                                    }}
                                                    value={{ value: selectedItemColor.value, label: selectedItemColor.label}}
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
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={supplierData}
                                                    onChange={(e) => { 
                                                        setSelectedSupplier({  label: e.label, value: e.value  });;                                                        
                                                        onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                            selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                            e.value,selectedItemUOM.value,consumption);
                                                    }}
                                                    value={{ value: selectedSupplier.value, label: selectedSupplier.label}}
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
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemUOMData}
                                                    onChange={(e) => { 
                                                        setSelectedItemUOM({  label: e.label, value: e.value  });;                                                        
                                                        onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                            selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                            selectedSupplier.value,e.value,consumption);
                                                    }}
                                                    value={{ value: selectedItemUOM.value, label: selectedItemUOM.label}}
                                            />
                                            )}
                                        name="unitid"
                                        control={control}
                                        ref={register({ required: true })}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-2" title="Garments Size">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">GMT Size:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemGMTData}
                                                    onChange={(e) => { 
                                                        setSelectedItemGMT({  label: e.label, value: e.value  });
                                                    }}
                                                    value={{ value: selectedItemGMT.value, label: selectedItemGMT.label}}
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
                                    <label className="control-label">Brand:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemBrandData}
                                                    onChange={(e) => { 
                                                        setSelectedItemBrand({  label: e.label, value: e.value  });
                                                    }}
                                                    value={{ value: selectedItemBrand.value, label: selectedItemBrand.label}}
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
                                    <input autocomplete="off"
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
                                <div className="col-md-5 text-right">
                                    <label className="control-label required">Consumption:</label>
                                </div>
                                <div className="col-md-7 ">
                                    <input autocomplete="off"
                                        type="number"
                                        style={inputStyle}
                                        name="consumption"
                                        min="0"
                                        step="1"
                                        value={consumption}
                                        onChange={(e) => { 
                                            setConsumption(parseFloat(e.target.value));;                                                        
                                            onChangeValidateFn(selectedBuyer.value,selectedSeason.value,selectedItemGroup.value,
                                                selectedItemCategory.value,selectedItem.value,selectedItemColor.value,
                                                selectedSupplier.value,selectedItemUOM.value,parseFloat(e.target.value));
                                        }}
                                        ref={register({ required: true })}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-5 text-right">
                                    <label className="control-label">Wastage (%):</label>
                                </div>
                                <div className="col-md-7 ">
                                    <input autocomplete="off"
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
                                    <input autocomplete="off"
                                        type="number"
                                        style={inputStyle}
                                        name="requiredqty"
                                        min="0"
                                        step="1"
                                        value={ RoundValueFn(orderQty*(consumption+(wastage/100)))}
                                        ref={register}
                                        readOnly
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-2">
                                <button className="btn btn-primary" onClick={addItemFn} disabled={!checkValidated} style={{ height:"28px",paddingTop:"5px" }} > {" "} <i className="fa fa-plus-circle"></i> Add Item</button>                                    
                                <button className="btn btn-danger" onClick={resetForm} style={{ height: "30px", paddingTop:"5px" }}> <i className="fa fa-repeat"> </i> Reset</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <Grid container spacing={1}>
                <Grid item xs={12}>
                    <MaterialTable
                            columns={columns}
                            title={selectedItemGroup.label+' Details'}
                            icons={tableIcons}
                            data={data}
                            style={{
                                boxShadow: "none",
                                whiteSpace: "pre",
                                overflowY: "auto",
                                textOverflow: "ellipsis",
                                overflow: "hidden",
                            }}
                            localization={{
                                toolbar: {
                                exportCSVName: "Export Excel",
                                exportPDFName: "Export PDF",
                                },
                            }}
                            options={{
                                exportButton: true,
                                exportAllData: true,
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
                                // row: {
                                //   transition: "all 300ms ease 0s",
                                //  backgroundColor: "white",
                                //  color: "black",
                                //  opacity: "6.2 !important",
                                // },

                                maxBodyHeight: 400,
                                actionsColumnIndex: -1,
                                addRowPosition: "last",
                            }}
                            editable={{
                                // onRowAdd: (newData) =>
                                //   new Promise((resolve, reject) => {
                                //     setTimeout(() => {
                                //       //handleRowAdd(newData, resolve);
                                //     }, 10);
                                //   }),
                                // onRowUpdate: (newData, oldData) =>
                                //   new Promise((resolve, reject) => {
                                //     setTimeout(() => {
                                //       handleRowUpdate(newData, oldData, resolve);
                                //       resolve();
                                //     }, 10);
                                //   }),
                                onRowDelete: (deleteData) =>
                                new Promise((resolve, reject) => {
                                    setTimeout(() => {
                                    // handleRowDelete(deleteData, resolve);
                                    resolve();
                                    }, 700);
                                }),
                            }}
                            />
                        </Grid>
            </Grid>
                        
            <div className="card">
                <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row">
                        <div className="form-group col-md-12">
                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" > <i className="fa fa-arrow-left"> </i> Back To List </button>
                            <div className="pull-right" style={{ marginRight: "1.5em" }}>
                                <button className="btn btn-primary" onClick={postSaveFn} disabled={data.length==0}> {" "} <i className="fa fa-floppy-o "></i> Submit</button>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
               
        </>
    );
}
export default GsmAndShrinkageCreate;