import React, { useState, useEffect, useContext } from "react";
import DataTable from "react-data-table-component";
import { Controller, useForm } from "react-hook-form";
import { useHistory,useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { RoundValueFn} from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import makeAnimated from "react-select/animated";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
require("./styles.css");

function RequirementSheetEdit() {
    const history = useHistory();
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
        backgroundColor: "white",
    };
    
  
    
    const { Id } = useParams();
    const { register, control, handleSubmit, errors, reset, getValues } = useForm(
        {
            mode: "onTouched",
            //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
        }
    );

    const backToList = () => {
        history.goBack();
        reset();
        window.open("about:blank", "_self");
        window.close();
    };
    const animatedComponents = makeAnimated();
    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: "pointer",
        color: state.isFocused ? "blue" : "black",
    });


    const globalValue = useContext(GlobalValue);

    // first part
    const [masterInfo, setMasterInfo] = useState({id:0, buyerid:0, buyername:'', seasonid:0, seasonname:'', styleid:'0', stylename:'', ordergroup:'',  pono:''});
    const [styleStore,setStyleStore]=useState('0');
    const [orderGroupStore,setOrderGroupStore]=useState('0');
    const [pOStore,setPOStore]=useState('0');
    const [datalist, setDataList]=useState([]);
    const [itemGroupData,setItemGroupData]=useState([]);
    const [selectedItemGroup, setSelectedItemGroup] = useState({label: "", value: 0});

    const [buyerBrandData,setBuyerBrandData]=useState([]);
    const [selectedBuyerBrand, setSelectedBuyerBrand] = useState({label: "", value: 0});

  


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

    const [orderQty, setOrderQty] = useState(0);
    const [consumption, setConsumption] = useState(0);
    const [wastage, setWastage] = useState(0);
    const [notes, setNotes] = useState(null);
    const [checkValidated, setCheckValidated] = useState(false);

    const [itemSizeList, setItemSizeList] = useState([]);
      const [selectedItemSize, setSelectedItemSize] = useState({
        label: "",
        value: "",
        meter: 1
      });
      const [meter, setMeter] = useState(1);

    const [data, setData] = useState([]);
    const [detailIdNo, SetDetailIdNo] = useState(0);
    useEffect(() => {
      GetByID();
      loadItemSize();
      loadBrandData();
    
  
    }, [Id]);

    const loadBrandData = ()=>{
        debugger
                instance.post("Common/GetDropDownItemBrand").then((res) =>{
                    var result = res.data.res
                    let itembrand = result.filter(res => res.buyer_item == "Item");
                    let buyerbrand = result.filter(res => res.buyer_item == "Buyer");
                    itembrand.unshift({ value: 0, label: "-- Item Brand--" });
                    buyerbrand.unshift({ value: 0, label: "-- Buyer Brand--" });
                    setItemBrandData(itembrand);
                    setBuyerBrandData(buyerbrand);
                 //    setItemBrandData()
                 });
            }

    const GetByID = async () => {
        debugger
      if(Id>0){ 
         instance.post(`RequirementSheet/Get_RequirementSheet_By_Id/${
            encodeURIComponent(Id)}`).then((rlt)=>{
          setMasterInfo(rlt.data);
          setStyleStore(rlt.data?rlt.data.styleid==''?'0':rlt.data.styleid:'0');
          setOrderGroupStore(rlt.data?rlt.data.ordergroup=='All Group'?'0':rlt.data.ordergroup:'0');
          setPOStore(rlt.data?rlt.data.pono=='All PO'?'0':rlt.data.pono:'0');
        //   setSelectedItemGroup({label: rlt.data.itemgroupname, value:rlt.data.itemgroupid});
        var style = rlt.data?rlt.data.styleid==''?'0':rlt.data.styleid:'0';
        var   ordergroup = rlt.data?rlt.data.ordergroup=='All Group'?'0':rlt.data.ordergroup:'0'
        var po = rlt.data?rlt.data.pono=='All PO'?'0':rlt.data.pono:'0'
          loadDetailFn();
          debugger
          instance.post(`Common/GetDropDownGMTSizeByStore/${
           encodeURIComponent(rlt.data.buyerid)}/${
            encodeURIComponent(rlt.data.seasonid)}/${
                encodeURIComponent(style)}/${
                    encodeURIComponent(ordergroup)}/${
                        encodeURIComponent(po)}`

            ).then((res) => setItemGMTData(res.data.res));
        //   instance.post("Common/GetDropDownItemGroup").then((res) => setItemGroupData(res.data.res));
          
        loadColor(rlt.data.buyerid);
          instance.post("Common/GetDropDownItemSupplier").then((res) => setSupplierData(res.data.res));
          instance.post("Common/GetDropDownItemUOM").then((res) => setItemUOMData(res.data.res)); 
        //   instance.post("Common/GetDropDownItemBrand").then((res) => setItemBrandData(res.data.res)); 
        //   setTimeout(() => {resetForm();}, 5000);
         });
      }
      else{backToList();}
    };

    const loadColor = (buyer)=>{
        instance.post(`Common/get_itemcolor/${encodeURIComponent(buyer)}`).then((res) => setItemColorData(res.data.res)); 
         
        setSelectedItemColor({ label: "", value: 0 });
    }

    const loadDetailFn=()=>{ instance.post(`RequirementSheet/Get_Details_By_RequirementSheet_Id/${
        encodeURIComponent(Id)}`).then((res)=>{
        setData(res.data); 
         setSelectedItemGroup({label: res.data[0].itemgroupname, value:res.data[0].itemgroupid});
         setSelectedItemCategory({  label: res.data[0].itemcategoryname, value: res.data[0].itemcategoryid  });
        // setSelectedItem({  label: res.data[0].itemname, value: res.data[0].itemid, remarks:res.data[0].itemdescription , fabricModel:res.data[0].model, r3Code:res.data[0].r3Code  });
        // setSelectedItemColor({  label: res.data[0].itemcolorname, value: res.data[0].itemcolorid  });
        // setSelectedSupplier({  label: res.data[0].suppliername, value: res.data[0].supplierid  });
        // setSelectedItemUOM({  label: res.data[0].itemuomname, value: res.data[0].itemuomid  });
        // setSelectedItemGMT({  label: res.data[0].itemgmtsizename, value: res.data[0].itemgmtsizeid  });
        // setSelectedItemSize({  label: res.data[0].itemsizeName, value: res.data[0].itemSizeId  });
        // setSelectedBuyerBrand({  label: res.data[0].buyerbrand, value: res.data[0].buyerbrandid  });
        // setSelectedItemBrand({  label: res.data[0].itembrandname, value: res.data[0].itembrandid  });
        // setOrderQty(res.data[0].orderqty);
        // setConsumption(res.data[0].consumption);
        // setWastage(res.data[0].wastage);
        
    });}
        
    
    

     const handleChangeOrderQty = (sizeid) => {
          instance.post(`Common/GetDropDownOrderQuantityByStore/${
                    encodeURIComponent(masterInfo.buyerid)}/${
                        encodeURIComponent(masterInfo.seasonid)}/${
                            encodeURIComponent(styleStore)}/${
                                encodeURIComponent(orderGroupStore)}/${
                                    encodeURIComponent(pOStore)}/${
                                        encodeURIComponent(sizeid)}`
                ).then((res) => setOrderQty(res.data));
      };
 
    const loadItemCategoryOptions = (e) => {
        instance.post(`Common/GetDropDownItemCategory/${encodeURIComponent(e)}`).then((res) => { setItemCategoryData(res.data.res); });     
    };
    const loadItemOptions = (e) => {
        debugger
     // instance.post(`Common/GetDropDownItemForStore/${e}`).then((res) => setItemData(res.data.res));
      instance.post(`Common/GetDropDownItemForStore/${
        encodeURIComponent(e)}/${
            encodeURIComponent(masterInfo.buyerid)}/${
                encodeURIComponent(styleStore)}`).then((res) => setItemData(res.data.res));
    };

    const loadItemSize = () => {
    
        return instance
          .post(`Grn/get_item_Size`)
          .then((res) => setItemSizeList(res.data.res));
      };

    var columns = [
        // {
        //     title: "SL",
        //     //selector: "id",
        //     width:50,
        //     cell: (row, index) => index + 1
        // },
        {
            title: "Action",
            width: 200,
            right: true,
            render: (row) => (
              <div className="pull-right">
                <ul className="list-inline m-0">
                  <li className="list-inline-item">
                    <button
                      className="btn btn-success btn-sm rounded-0"
                      onClick={() => handleEdit(row)}
                      type="button"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Edit"
                    >
                      <i className="fa fa-edit"></i>
                    </button>
                  </li>
                  <li className="list-inline-item">
                
                    <button
                      className="btn btn-danger btn-sm rounded-0"
                      onClick={() => handleDelete(row)}
                      type="button"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Delete"
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  
      
                  </li>
                </ul>
              </div>
            ),
          },
        {
            title: "Category",
            width: 150,
            field: "itemcategoryname",
            render: rowData => (
                <div>
                    <span  title={rowData.itemcategoryname}>{ rowData.itemcategoryname && rowData.itemcategoryname.length > 20 ? `${rowData.itemcategoryname.substring(0, 20)}...` : rowData.itemcategoryname}</span>
                </div>
            ),
            
        },
        {
            title: "Item",
            field: "itemname",
            width: 150,
            render: rowData => (
                <div>
                    <span  title={rowData.itemname}>{ rowData.itemname && rowData.itemname.length > 20 ? `${rowData.itemname.substring(0, 20)}...` : rowData.itemname}</span>
                </div>
            ),
        },
        {
            title: "Item Code/ PDM",
            field: "pdmcode",
            width: 100,
            render: rowData => (
                <div>
                    <span  title={rowData.pdmcode}>{ rowData.pdmcode && rowData.pdmcode.length > 10 ? `${rowData.pdmcode.substring(0, 10)}...` : rowData.pdmcode}</span>
                </div>
            ),
        },
        {
            title: "Description",
            field: "itemdescription",
            width: 200,
            render: rowData => (
                <div>
                    <span  title={rowData.itemdescription}>{ rowData.itemdescription &&  rowData.itemdescription.length > 20 ? `${rowData.itemdescription.substring(0, 20)}...` : rowData.itemdescription}</span>
                </div>
            ),
        },
        {
            title: "Actual Description",
            field: "actualdescription",
            width:200,
            render: rowData => (
                <div>
                    <span  title={rowData.actualdescription}> { rowData.actualdescription && rowData.actualdescription.length > 20 ? `${rowData.actualdescription.substring(0, 20)}...` : rowData.actualdescription}</span>
                </div>
            ),
        },
        {
            title: "Placement",
            field: "itemdescription",
            width: 200,
            render: rowData => (
                <div>
                <span  title={rowData.placement}> { rowData.placement && rowData.placement.length > 20 ? `${rowData.placement.substring(0, 20)}...` : rowData.placement}</span>
            </div>
            ),
        },
        {
            title: "Supplier",
            field: "suppliername",
            width: 150,
            render: rowData => (
                <div>
                    <span  title={rowData.suppliername}>{rowData.suppliername && rowData.suppliername.length > 15 ? `${rowData.suppliername.substring(0, 15)}...` : rowData.suppliername}</span>
                </div>
            ),
        },
        {
            title: "Gmt Color",
            field: "model",
            width:100,
            render: rowData => (
                <div>
                    <span  title={rowData.model}>{rowData.model && rowData.model.length > 15 ? `${rowData.model.substring(0, 15)}...` : rowData.model}</span>
                </div>
            ),
        },
        {
            title: "Gmt Color Code",
            field: "gmtcolorcode",
            width:100,
            render: rowData => (
                <div>
                    <span  title={rowData.gmtcolorcode}>{rowData.gmtcolorcode && rowData.gmtcolorcode.length > 15 ? `${rowData.gmtcolorcode.substring(0, 15)}...` : rowData.gmtcolorcode}</span>
                </div>
            ),
        },
          
        {
            title: "Item Color",
            field: "itemcolorname",
            width:150,
        },
        {
            title: "Item Color Code",
            field: "itemcolorcode",
            width:150,
        },
        {
            title: "GMT Size",
            field: "itemgmtsizename",
            width:100,
        },
        {
            title: "Item Size",
            field: "itemsizeName",
            width:100,
        },
        {
            title: "PO",
            field: "pono",
            width:100,
            render: rowData => (
                <div>
                    <span  title={rowData.pono}>{rowData.pono && rowData.pono.length > 15 ? `${rowData.pono.substring(0, 15)}...` : rowData.pono}</span>
                </div>
            ),
        },
        {
            title: "Consumption",
            field: "consumption",
            width:100,

        },
        {
            title: "Order Qty",
            field: "orderqty",
            width:100,
        },
        {
            title: "UOM",
            field: "itemuomname",
            width:100,
        },
        {
            title: "Required Qty",
            field: "requiredqty",
            width:100,

        },
        {
            title: "Wst(%)",
            field: "wastage",
            width:100,

        },
       
        {
            title: "Total Qty",
            field: "totalqty",
            width:100,

        },
        {
            title: "Critical  Item",
            field: "maxCriticalItemFact",
            width:100,
            render: rowData => (
                <div>
                    <span>{rowData.maxCriticalItemFact ==0 ? "No" : "Yes"}</span>
                </div>
            ),
        },
        {
            title: "Thread Shade",
            field: "threadShade",
            width:100,

        },
        {
            title: "Thread Finish",
            field: "threadFinish",
            width:100,

        },
       
        {
            title: "Item Measurement",
            field: "itemmeasurement",
            width:100,

        },
        {
            title: "FG Item Code",
            field: "fgitemcode",
            width:100,

        },  
        
      ];

    const resetForm = () => {
        SetDetailIdNo(0);
        // setSelectedItemGroup({ label: "", value: 0 });
        setSelectedItemColor({ label: "", value: 0 });
        setSelectedSupplier({ label: "", value: 0 });
        setSelectedItemUOM({ label: "", value: 0 });
        setSelectedItemGMT({ label: "", value: 0 });
        setSelectedItemBrand({ label: "", value: 0 });
        
        // setItemCategoryData([]);
        // setSelectedItemCategory({ label: "", value: 0 });
        
        setItemData([]);
        setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""});
        handleChangeOrderQty('0'); 
        setConsumption(0);
        setWastage(0);
        setCheckValidated(false);
    };
 const addItemFn=()=>{
    debugger
   var sveVar= {
        id:detailIdNo,masterid:masterInfo.id, buyerid:masterInfo.buyerid, buyername:masterInfo.buyername, seasonid:masterInfo.seasonid, seasonname:masterInfo.seasonname,
        styleid:masterInfo.styleid, stylename:masterInfo.stylename, ordergroup:masterInfo.ordergroup, pono:masterInfo.pono,
        itemgroupid:selectedItemGroup.value, itemgroupname:selectedItemGroup.label, itemcategoryid:selectedItemCategory.value, itemcategoryname:selectedItemCategory.label,
        itemid:selectedItem.value, itemname:selectedItem.itemname, stcode:selectedItem.stcode, hscode:selectedItem.hscode, pdmcode:selectedItem.bitemcode,
        itemdescription:selectedItem.remarks, itemcolorid:selectedItemColor.value, itemcolorname:selectedItemColor.label, supplierid:selectedSupplier.value,
        suppliername:selectedSupplier.label, itemuomid:selectedItemUOM.value, itemuomname:selectedItemUOM.label, itemgmtsizeid:selectedItemGMT.value, itemSizeId:selectedItemSize.value,
        itemgmtsizename:selectedItemGMT.label, itembrandid:selectedItemBrand.value, buyerbrandid:selectedBuyerBrand.value, itembrandname:selectedItemBrand.label,  remarks:notes,
        orderqty:orderQty, consumption:consumption, wastage:wastage, 
        operation: datalist.operation.toString(), 
        styleDetails :  datalist.stylename.toString(), 
        orderGroupDetails :datalist.ordergroup.toString(), 
        poNoDetails : datalist.pono.toString(), 
        colorDetails: datalist.model.toString(), 

        requiredqty:RoundValueFn(((orderQty*consumption)+((orderQty*consumption)*(wastage/100))) /parseInt(selectedItemSize.meter =='' || selectedItemSize.meter == undefined?1:selectedItemSize.meter)),
        active:1, ssogno:0, userid: globalValue.userid, adloginid: globalValue.adloginid,
    };

    if(detailIdNo>0){
        instance.post("RequirementSheet/AddUpdate_Detail_RequirementSheet", JSON.stringify(sveVar))
        .then((res) =>  res.data == "Created" ||  res.data == "Updated"  ? toast.success(res.data) : toast.warning(res.data), 
        SetDetailIdNo(0),
        setSelectedItem({label: "", value: 0, stcode:"", hscode:"", bitemcode:"", itemname:"", remarks:""}),
        setNotes(''),
        setWastage(0),
        setOrderQty(0),
        setConsumption(0),
        setCheckValidated(false),
        setSelectedItemColor({label:"", value:0}),
        setSelectedItemUOM({label:"", value:0}),
        setSelectedSupplier({label:"", value:0}),
        setSelectedItemGMT({label:"", value:0}),
        setSelectedItemBrand({label:"", value:0}),
        setSelectedBuyerBrand({label:"", value:0}),
        loadDetailFn()
        ).catch((error) => console.log(error));
    }else{
        toast.error("Please select a row first")
    }
    
 };
const onChangeValidateFn=(itemGroupVal,itemCategoryVal,itemVal,itemColorVal,supplierVal,itemUOMVal,consumptionVal)=>{
    if(masterInfo.buyerid>0 && masterInfo.seasonid>0 && itemGroupVal>0 && itemCategoryVal>0
        && itemVal>0 && itemColorVal>0 && supplierVal>0 && itemUOMVal>0
        && orderQty>0 && consumptionVal>0 ) {  setCheckValidated(true);  }
    else  {  setCheckValidated(false);  }
};


const handleEdit = (row) => {
    debugger
    SetDetailIdNo(row.id);
    loadItemCategoryOptions(row.itemgroupid);
    loadItemOptions(row.itemcategoryid);
   // setSelectedItemGroup({ label: row.itemgroupname, value: row.itemgroupid });
   // setSelectedItemCategory({ label: row.itemcategoryname, value: row.itemcategoryid });
    // setSelectedItem({label: row.itemname +' / '+ row.stcode, value: row.itemid, stcode:row.stcode, hscode:row.hscode, bitemcode:row.bitemcode, itemname:row.itemname, remarks:row.itemdescription});
    setSelectedItem({label: row.itemname, value: row.itemid, stcode:row.stcode, hscode:row.hscode, bitemcode:row.bitemcode, itemname:row.itemname, remarks:row.itemdescription});
    setSelectedItemColor({ label: row.itemcolorname, value: row.itemcolorid });
    setSelectedSupplier({ label: row.suppliername, value: row.supplierid });
    setSelectedItemUOM({ label: row.itemuomname, value: row.itemuomid });
    setSelectedItemGMT({ label: row.itemgmtsizename, value: row.itemgmtsizeid });
    setSelectedItemBrand({ label: row.itembrandname, value: row.itembrandid });
    setSelectedBuyerBrand({ label: row.buyerbrand, value: row.buyerbrandid });
     setSelectedItemSize({ label: row.itemsizeName, value: row.itemSizeId, meter: row.meter,});
     setDataList(row)
    setOrderQty(row.orderqty);
    setConsumption(row.consumption);
    setWastage(row.wastage);
    setNotes(row.comments)
    setCheckValidated(true);
  };

const handleDelete = (row) => {
    //debugger;
    var finaldata = { ...row, ...globalValue };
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
                  .post("RequirementSheet/DeleteRequirementSheet_Details", JSON.stringify(finaldata))
                  .then((res) => loadDetailFn())
                  .catch((error) => console.log(error))
                  .finally(toast.success("Successfully Deleted"));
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

    return (
        <>
            <ToastLoad />
            <div className="card">
                <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                        {/* <div className="form-group col-md-2">
                          <p className="control-label text-left">Buyer: {masterInfo?masterInfo.buyername:''}</p>
                         
                        </div> */}
                        <div className="form-group col-md-2">
                         
                          <p className="control-label text-left">Season: {masterInfo?masterInfo.seasonname:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">Style: {datalist?datalist.stylename:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">Operation: {datalist?datalist.operation:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">Order Group: {datalist?datalist.ordergroup:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">PO: {datalist?datalist.pono:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">Color/Model: {datalist?datalist.model:''}</p>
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
                                    <label className="control-label required">Item Group:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                                <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemGroupData}
                                                    onChange={(e) => { 
                                                        // setSelectedItemGroup({  label: e.label, value: e.value  });
                                                        // loadItemCategoryOptions(e.value);                                                        
                                                        // onChangeValidateFn(e.value, selectedItemCategory.value,selectedItem.value,selectedItemColor.value, selectedSupplier.value,selectedItemUOM.value,consumption);
                                                        // handleChangeOrderQty(selectedItemGMT.value); 
                                                     }}
                                                    value={{ value: selectedItemGroup.value, label: selectedItemGroup.label}}
                                                    isDisabled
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
                                    <label className="control-label">Item Category:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                                <Select
                                                        styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                        options={itemCategoryData}
                                                        onChange={(e) => { 
                                                           
                                                            // setSelectedItemCategory({  label: e.label, value: e.value  });
                                                            // loadItemOptions(e.value);                                                        
                                                            // onChangeValidateFn(selectedItemGroup.value, e.value,selectedItem.value,selectedItemColor.value, selectedSupplier.value,selectedItemUOM.value,consumption);
                                                       
                                                        }}
                                                        value={{ value: selectedItemCategory.value, label: selectedItemCategory.label}}
                                                        isDisabled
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
                                    <label className="control-label">Item/PDM Code:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemData}
                                                    onChange={(e) => { 
                                                       
                                                         setSelectedItem({  label: e.label, value: e.value, stcode:e.stcode, hscode:e.hscode, bitemcode:e.bitemcode, itemname:e.itemname, remarks:e.remarks});                                                      
                                                        // onChangeValidateFn(selectedItemGroup.value, selectedItemCategory.value,e.value,selectedItemColor.value, selectedSupplier.value,selectedItemUOM.value,consumption);
                                                    
                                                    }}
                                                    value={{ value: selectedItem.value, label: selectedItem.label}}
                                                    // isDisabled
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
                                    <textarea  autocomplete="off"
                                        type="text"
                                        textA
                                        style={inputStyle}
                                        name="requiredqty"                                      
                                        value={ selectedItem.remarks}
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
                                    <textarea  autocomplete="off"
                                        type="text"
                                        textA
                                        style={inputStyle}
                                        name="requiredqty"                                      
                                        value={ selectedItem.fabricModel}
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
                                    <textarea  autocomplete="off"
                                        type="text"
                                        textA
                                        style={inputStyle}
                                        name="requiredqty"                                      
                                        value={ selectedItem.r3Code}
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
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemColorData}
                                                    onChange={(e) => { 
                                                      
                                                        setSelectedItemColor({  label: e.label, value: e.value  });;                                                        
                                                        onChangeValidateFn(selectedItemGroup.value, selectedItemCategory.value,selectedItem.value,e.value, selectedSupplier.value,selectedItemUOM.value,consumption);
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
                                                        onChangeValidateFn(selectedItemGroup.value, selectedItemCategory.value,selectedItem.value,selectedItemColor.value, e.value,selectedItemUOM.value,consumption);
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
                                                        onChangeValidateFn(selectedItemGroup.value, selectedItemCategory.value,selectedItem.value,selectedItemColor.value, selectedSupplier.value,e.value,consumption);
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
                                                        handleChangeOrderQty(e.value);
                                                        setSelectedItemGMT({  label: e.label, value: e.value  });
                                                    }}
                                                    value={{ value: selectedItemGMT.value, label: selectedItemGMT.label}}
                                           isDisabled
                                                    />
                                            )}
                                        name="gmtsizeid"
                                        control={control}
                                        ref={register}
                                    />
                                </div>
                            </div>
                        </div>

                        
<div className="form-group col-md-2" title="Garments Size">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Item Size/Width:</label>
                                </div>
                                <div className="col-md-8 ">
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
                              options={
                                itemSizeList
                                  ? itemSizeList
                                  : []
                              }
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
                                
                            </div>
                        </div>

                        {/* <div className="form-group col-md-2">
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
                        </div> */}

<div className="form-group col-md-2">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Buyer Brand:</label>
                                </div>
                                <div className="col-md-8 ">
                                    <Controller
                                        render={() => (
                                            <Select
                                                   
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={buyerBrandData}
                                                    onChange={(e) => { 
                                                         loadBrandData();
                                                        setSelectedBuyerBrand({  label: e.label, value: e.value  });
                                                    }}
                                                    value={{ value: selectedBuyerBrand.value, label: selectedBuyerBrand.label}}
                                                    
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
                                                   
                                                    styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemBrandData}
                                                    onChange={(e) => { 
                                                        loadBrandData();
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
                                            onChangeValidateFn(selectedItemGroup.value, selectedItemCategory.value,selectedItem.value,selectedItemColor.value, selectedSupplier.value,selectedItemUOM.value,parseFloat(e.target.value));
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
                                        // value={ RoundValueFn((orderQty * consumption +(wastage/100)))}
                                        // value={RoundValueFn((orderQty*consumption)+((orderQty*consumption)/(wastage/100)))}
                                       // value={RoundValueFn(((orderQty*consumption)+((orderQty*consumption)*(wastage/100))) /parseInt(selectedItemSize.meter =='' || selectedItemSize.meter == undefined?1:selectedItemSize.meter))}
                                       
                                         value={RoundValueFn(((orderQty*consumption)+((orderQty*consumption)*(wastage/100))) /parseInt(selectedItemSize.meter =='' || selectedItemSize.meter == undefined?1:selectedItemSize.meter))}
                                       ref={register}
                                        readOnly
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-2">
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
                        </div>

                        
                    </div>
                    {/* <div className="form-row pl-5">
                    <div className="pull-right">
                    <div className="form-group col-md-12">
                                <button className="btn btn-primary" onClick={addItemFn} disabled={!checkValidated} style={{ height:"28px",paddingTop:"5px" }} > {" "} <i className="fa fa-floppy-o "></i> Submit</button>                                    
                                <button className="btn btn-danger" onClick={resetForm} style={{ height: "30px", paddingTop:"5px" }}> <i className="fa fa-repeat"> </i> Reset</button>
                        </div>
                        </div>
                    </div> */}

<div className="form-row pt-2">
              <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
          <button className="btn btn-primary" onClick={addItemFn} disabled={!checkValidated} style={{ height:"28px",paddingTop:"5px" }} > {" "} <i className="fa fa-floppy-o "></i> Submit</button>                                    
            <button className="btn btn-danger" 
             onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i> Reset
            </button>
            
          </div>
        </div>
              </div>

                </div>
            </div>
            
       
          {/* <DataTable
            title="Details List"
            columns={columns}
            data={data}
            highlightOnHover
            pagination
            paginationServer
          
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
      
            customStyles={customStyles}
          
          /> */}

 <Grid container spacing={1}>
 <Grid item xs={12}> 
 <MaterialTable
  columns={columns}
  title={'Detail List'}
  icons={tableIcons}
  data={data}
//   style={{
//     whiteSpace: "pre",
//     overflowY: "auto",
//     overflowX: "auto",
//     textOverflow: "ellipsis",
//   }}
//   options={{
//     filtering: true,
//     selection: false,
//     showTitle: false,
//     toolbar: false,
//     search: false,
//     paging: false,

//     headerStyle: {
     

//       position: "sticky",
//       top: "0",
//       backgroundColor: "#3c8dbc",
//       color: "#fff",
//       height: 10,

//       fontSize: "12px",
//       textAlign: "center",
//     },
//     cellStyle: {
//       backgroundColor: "#05AABE",
//       color: "#fff",
//       height: 25,
//       width: 5,
//       padding: 2,
//       textAlign: "center",
//     },
//     rowStyle: {
//       height: 25,
//       padding: 2,
//     },

//     width: "600px",
//     maxBodyHeight: "620x",
//     overflowY: "inherit",
//     overflowX: "inherit",
//     actionsColumnIndex: -1,
//     addRowPosition: "first",
//   }}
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
    filtering: true,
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
    maxBodyHeight: "450px",
    overflowY: "inherit",
    overflowX: "inherit",
    actionsColumnIndex: -1,
    addRowPosition: "first",
  }}
//   components={{
//     Container: (props) => <div {...props} style={{ maxHeight: '500px', overflow: 'auto' }} />,
//   }}
/> 


             
          </Grid>
</Grid>   

  
                        
            <div className="card">
                <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row">
                        <div className="form-group col-md-12">
                        <button type="button" onClick={backToList} className="btn btn-info pull-right" data-toggle="tooltip" data-placement="Back" title="Close" > <i className="fa fa-arrow-left"> </i> Back To List </button>
                        </div>
                     </div>
                </div>
            </div>
               
        </>
    );
}
export default RequirementSheetEdit;