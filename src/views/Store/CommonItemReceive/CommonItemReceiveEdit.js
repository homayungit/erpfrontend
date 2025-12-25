import React, { useContext, useEffect, useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,

  RoundValueFn,
} from "src/CommonFunction";
require("./styles.css");
// import { withStyles } from 'material-ui/styles';

function CommonItemReceiveEdit() {
  const nodeRef = useRef(null);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const backToList = () => {
    history.goBack();
    reset();
  };
  const {  
    Id,
  } = useParams();

  var initialValue = {
    invoiceNumber: "",
    consignmentNumber: "",
    challanNumber: "",
    lcNumber: "",
  };

  const [editdata, seteditdata] = useState({});
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  const [newData, setNewData] = useState([]);
  const [selectedFinalList, setSelectedFinalList] = useState([]);

  const [totalInvoiceQty, setTotalInvoiceQty] = useState(0.0);
  const [totalReceiveQty, setTotalReceiveQty] = useState(0.0);
  const [totalInvoiceRoll, setTotalInvoiceRoll] = useState(0.0);
  const [totalReceiveRoll, setTotalReceiveRoll] = useState(0.0);

  const [initialData, setInitialData] = useState(initialValue);
  const [storeTypeData, setStoreTypeData] = useState([]);
  const [selectedStoreType, setSelectedStoreType] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [isShow, setTIsShow] = useState(true);

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [bulkStyleLabel, setBulkStyleLabel] = useState("0");

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [itemOption, setItemOption] = useState();
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [receiveDate, setReceiveDate] = useState(null);
  const [expireDate, setExpireDate] = useState(null);
  const [itemType, setItemType] = useState(null);
  const [comments, setComments] = useState(null);

  
  const [fabricWashTypeData, setFabricWashTypeData] = useState([]);
  const [selectedFabricWashType, setSelectedFabricWashType] = useState({
    label: "",
    value: "",
  });

  const [currencyData, setCurrencyData] = useState([]);
  const [selectedCurrency, setSelectedCurrency] = useState({
    label: "",
    value: "",
  });

  
  const [storeData, setStoreData] = useState([]);
  const [selectedStore, setSelectedStore] = useState({
    label: "",
    value: "",
  });
  const [rackData, setRackData] = useState([]);
  const [selectedRack, setSelectedRack] = useState({
    label: "",
    value: "",
  });

  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });
  const [itemSizeModalSetup, setItemSizeModalSetup] = useState(false);

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [modulValue, setModulValue] = useState("");
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState({ label: "", value: 0 });



  useEffect(() => {
    initialLoadOptions();
    get_Str_Stores();
    // GetByID(Id);
    handleChangeItemGroup(Id)
    // loadStoreTypeOptions(0);
    getDate();
    loadBuyerOptions();
    loadCurrencyOptions();
  }, [Id]);

  const loadRack = (storeid) => {
    setSelectedRack({value:0, label:""});
    setRackData([]);
    instance
      .post(`commonitem/get_store_rack/${
        encodeURIComponent(storeid)}`)
      .then((res) => setRackData(res.data.res));
  };


  // const loadGRNInvoiceOptions = (id,BuyerId) => {
  //   console.log(id);
  //   id === undefined ? (id = "undefined") : (id = id);
  //   debugger;
  //   return instance
  //     .post(`Grn/GetInvoiceNoByBuyerID/${id}/${BuyerId}`)
  //     .then((res) => setInvoiceDDLData(res.data.res));
  // };


  const loadGRNInvoiceOptions = (inv,BuyerId, season) => {
    debugger
    setInvoiceDDLData([]);
  
    inv === undefined ? (inv = "undefined") : (inv = inv);
  var   invoice = (inv == undefined || inv == "" ||   inv == "undefined" ?'0':inv)
    debugger;
    return instance
      .post(`Grn/grn_invoice_by_buyerid/${
        encodeURIComponent(invoice)}/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent("0")}`)
      .then((res) => setInvoiceDDLData(res.data.res));
  };

 
  const loadCurrencyOptions = () => {
    instance
      .post("Common/GetDropDownCurrency")
      .then((res) => setCurrencyData(res.data.res));
  };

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

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`Grn/get_buydate/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));

    setData([]);
  };

  const handleChangeStyle = (season, style, item) => {
    // setItemOption([]);
    setSelectedItem({ label: "", value: 0 });

    instance
      .post(
        `Grn/get_item_PDM/${
          encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(season)}/${
        encodeURIComponent(style)}/${
        encodeURIComponent(item)}`)
      .then((res) => setItemOption(res.data.res));

    setData([]);
  };

  const handleChangeSeason = (season) => {
    // setBulkStyle("0");
    // setStyleOption([]);
    setSelectedStyle({ value: 0, label: "" });
    setSelectedItem({ value: 0, label: "" });

    var buyer = selectedBuyer.value;
    var season = season;
    instance
      .post(`Common/get_grn_style_by_buyer_season/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => {
        // var style = res.data.res;
        // style.unshift({ value: 0, label: "-- All Style--" });
        setStyleOption(res.data.res);
      });
    setData([]);
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setReceiveDate(today);

    get_washtype();
    // get_transporttype();
    // setCurrentDate(today);
  };

  const handleChangeItemGroup = () => {
    debugger
    setData([]);
    setTIsShow(false);
    debugger;
    if (
      Id
    ) {
      instance
        .post(
          `commonitem/get_commonItem_by_masterid/${
            encodeURIComponent(Id)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setTIsShow(true);
            setData(result);
            setData2(result);
            loadGRNInvoiceOptions('0',result[0].buyerid,'0');
            setSelectedSupplier({label: result[0].supplier,value: result[0].supplierid});
            setSelectedStore({label: result[0].store,value: result[0].storeid});
            loadRack(result[0].storeid);
            // get_Str_Stores();
            // get_Str_Rack();
          } else {
            toast.warning("No Data Found");
            setTIsShow(true);
          }
        })
        .catch((err) => {
          // toast.warning(err.message);
          console.log(err.message);
        });
    } else {
      toast.warning("Please Enter an Invoice Number and all required field");
    
      setTIsShow(true);
    }
  };



  const get_Str_Stores = () => {
    instance
      .post(`Grn/get_Str_Stores`)
      .then((res) => setStoreData(res.data.res));
  };

  // const get_Str_Rack = () => {
  //   instance.post(`Grn/get_Str_Rack`).then((res) => setRackData(res.data.res));
  // };

  const onInputChange = (e) => {
    // debugger;
    setInitialData({ ...initialData, [e.target.name]: e.target.value });
  };



  const clearElement = () => {
    // debugger;
    document.getElementById("myInput").value = "";
    document.getElementById("myInput1").value = "";
    document.getElementById("myInput2").value = "";
    document.getElementById("myInput3").value = "";
    document.getElementById("myInput4").value = "";
    document.getElementById("myInput5").value = "";

    // setData(data2);

    var datalist = [];
    var finalData = [...data2];
    var finalData2 = [...data2];
    if (selectedSupplier.value != 0) {
      newData.forEach((element) => {
        // if (element.tableData.checked == true  ) {

        //  datalist.push(element);

        const index = data2.findIndex((item) => element.sl === item.sl);

        if (index != -1) {
          data2.splice(index, 1);
        }

        // }
      });
      setData(data2);
      // setData(data)

      // setSelectedFinalList(datalist);

      //   if (datalist.length>0 ){
      //     // var listItem = []
      //     datalist.forEach((elecment)=>{
      //         // if(parseInt(element.rcvUnitQty)>0){
      //           // newData.push(elecment)
      //           elecment.supplier = selectedSupplier.label;
      //           elecment.supplierid = selectedSupplier.value;
      //           elecment.buydate = bulkBuyDateLabel;
      //           elecment.store = selectedStore.label;
      //           elecment.storeid = selectedStore.value;
      //           setData((data)=>[elecment,...data])

      //     })

      // }
    }
  };
  // const loadStoreTypeOptions = (Id) => {
  //   instance
  //     .post(`Common/get_itemgroup_by_requisitionid/${0}`)
  //     .then((res) => setItemGroupData(res.data.res));
  // };

  const get_washtype = () => {
    instance
      .post(`Common/get_washtype`)
      .then((res) => setFabricWashTypeData(res.data.res));
  };

  // const get_transporttype = () => {
  //   instance
  //     .post(`Common/get_transporttype`)
  //     .then((res) => setTransportTypeData(res.data.res));
  // };

  // const GetByID = async (Id) => {
  //   debugger;
  //   return instance
  //     .post(`commonitem/get_commonItem_by_masterid/${Id}`)
  //     .then((res) => {
  //       debugger;
  //       var result = JSON.parse(res.data.res);
       
  //       console.log(editdata);
  //       setSelectedBuyer({
  //         label: result[0].BuyerName,
  //         value: result[0].BuyerId,
  //       });
  //       setSelectedSeason({
  //         label: result[0].SeasonName,
  //         value: result[0].SeasonId,
  //       });
  //       setSelectedStyle({
  //         label: result[0].StyleName,
  //         value: result[0].StyleId,
  //       });
  //       setSelectedBuyDate({
  //         label: result[0].BuyDate,
  //         value: result[0].BuyDate,
  //       });

  //       setBulkBuyDate(result[0].BuyDate);
  //       setBulkBuyDateLabel(result[0].BuyDate);

  //       setSelectedOperation({
  //         label: result[0].Operation,
  //         value: result[0].Operation,
  //       });
  //       setReceiveDate(result[0].ReceivedDate);
  //       initialValue.invoiceNumber = result[0].InvoiceNo;
  //       initialValue.consignmentNumber = result[0].ConsignmentNo;
  //       initialValue.lcNumber = result[0].LcNo;
  //       initialValue.challanNumber = result[0].ChallanNo;

  //       setSelectedFabricWashType({
  //         label: result[0].WashTypeName,
  //         value: result[0].WashTypeId,
  //       });
  //       setSelectedTransportType({
  //         label: result[0].TransportTypeName,
  //         value: result[0].TransportTypeId,
  //       });
       
  //       setSelectedStore({
  //         label: result[0].StoreName,
  //         value: result[0].StoreId,
  //       });
  //       setSelectedItemGroup({
  //         label: result[0].ItemGroupName,
  //         value: result[0].ItemGroupId,
  //       });
       
  //     });
  // };

  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid: Yup.string(),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  // const onInputChange = (e) => {
  //   seteditdata({ ...editdata, [e.target.name]: e.target.value });
  // };

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };

  const handleChangeStyleForOperation = (value) => {
    // debugger;
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(`Grn/get_operation_by_style/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(styleid)}`)
      .then((res) => {
        var operation = res.data.res;
        // operation.unshift({ value: 0, label: "All Operation" });
        setOperationValue(operation);
      });
  };

  const resetForm = (e) => {
    setSelectedOperation({ label: "", value: 0 });
    setOperationValue([]);
    setInitialData({
      invoiceNumber: "",
      consignmentNumber: "",
      challanNumber: "",
      lcNumber: "",
    });
    setSelectedSupplier({ label: "", value: "" });
    setSelectedStore({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedItem({ label: "", value: "" });
    setSelectedFabricWashType({ label: "", value: "" });
 
   
    setSelectedBuyDate([]);
    setData([]);
    setData2([]);
    setNewData([]);
    setTIsShow(true);
    setTotalInvoiceQty(0);
    setTotalReceiveQty(0);
    setTotalInvoiceRoll(0);
    setTotalReceiveRoll(0);
  };

  //  const moveCursorToEnd = function(el, focused) {
  //     console.log('go');
  //     if (typeof el.selectionStart == "number") {
  //         el.selectionStart = el.selectionEnd = el.value.length;
  //     } else if (typeof el.createTextRange != "undefined") {
  //         if(!focused)
  //             el.focus();
  //         var range = el.createTextRange();
  //         range.collapse(false);
  //         range.select();
  //     }
  //     if(!focused)
  //         el.focus();
  //     }

  //     const  onbodyload = function() {
  //         elem = document.getElementById('totheend');
  //         moveCursorToEnd(elem);
  //     }

 
  var columns = [
    // { title: "id", field: "sl"},
    {
      title: "id",
      field: "sl",
      filtering: false,
      // hidden:true,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "SL",
      field: "sl",
      type: "numeric",
      hidden: true,
      filtering: false,
    },

    // {
    //   title: "Style",
    //   field: "style",
    //   width: 150,
    // },
   
    {
      title: "Color/Model",
      field: "color",
      width: "250px !important",
    },
    {
      title: "Size",
      field: "size",
      filtering: false,
    },
    {
      title: "Item",
      field: "item",
      width: 150,
    },

    {
      title: "PDM/Item Code",
      field: "itemCode",
      width: 150,
    },
    {
      title: "Item Colour",
      field: "itemcolor",
      width: 150,
    },
    {
      title: "UOM",
      field: "uom",
      filtering: false,
    },


    {
      title: "Item Width",
      field: "itemSize",
      filtering: false,
    },

    // {
    //   title: "Order Qty",
    //   field: "orderQty",
    //   filtering: false,
    // },

    {
      title: "Previous Received",
      field: "previousReceived",
      filtering: false,
    },

    // {
    //   title: "Required Qty",
    //   field: "requiredQty",
    //   filtering: false,
     
    // },
    // {
    //   title: "S / E",
    //   field: "se",
    //   filtering: false,
    // },
    {
      title: "INV Unit Qty",
      field: "invoiceqty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            // autoFocus={props.invUnitQty == null?'': props.sl}
            style={inputStyle}
            id="myInput100"
            defaultValue={props.invoiceqty}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
            key={props.sl}
            min="0"
            // autocomplete="off"
            onChange={(e) => {
              debugger;
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.invoiceqty = parseFloat(e.target.value);
                  element.invoiceqty = parseFloat(e.target.value);
                }
              });

              //  setData((data) => [...data])
            }}
          />
        );
      },
    },

    {
      title: "RCV Unit Qty",
      field: "receiveQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            // autofocus
            style={inputStyle}
            // value={props.rcvUnitQty}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.receiveQty}
            key={props.sl}
            min="0"
            // autocomplete="off"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.receiveQty = parseFloat(e.target.value);
                }
              });
              //  setData((data) => [...data])
            }}
          />
        );
      },
    },
    
    {
      title: "Unit Price",
      field: "unitPrice",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.unitPrice}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            min="0"
            step=".1"
            max="100"
            onBlur={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.unitPrice = parseFloat(e.target.value == null?0:e.target.value);
                  element.totalPrice =
                    parseFloat(props.unitPrice) * parseInt(props.rcvUnitQty);
                }
              });
              // setData((data) => [...data])
            }}
          />
        );
      },
    },

    {
      title: "Total Price",
      field: "totalPrice",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            readOnly
            type="number"
            style={inputStyle}
            defaultValue={props.totalPrice}
            min="0"
            key={`${Math.floor(Math.random() * 1000)}-min`}
          />
        );
      },
    },

    {
      title: "Rack",
      field: "rackid",
      width: 150,
      filtering: false,
      render: (props, olddata) => {
        return (
          <Controller
          control={control}
          name="seaspmid"
          render={({ onChange, value, label, name, ref }) => (
            <Select
              classNamePrefix="select"
              cacheOptions
              defaultOptions
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                  backgroundColor: "white",
                  color: "black",
                }),
              }}
             
              getOptionLabel={(e) => e.label}
              getOptionValue={(e) => e.value}
             
              options={rackData ? rackData : []}
              onChange={(val) => {
               
                onChange(
                  
                  (val.value, val.label),
                  
                  (props.rackid = val.value),
                  (props.rack = val.label)
                );
                // setData((data)=>[...data])
              }
              }   
              

            

              value={{
                label: props.rack,
                value: props.rackid,
              }}
             
            />
          )}
          rules={{ required: "Please Select" }}
        />

        );
      },

    },


    {
      title: "Expire Date",
      field: "binno",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.binno}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.binno = value;
            }}
          />
        );
      },
    },


    {
      title: "BIN NO",
      field: "binno",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.binno}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.binno = value;
            }}
          />
        );
      },
    },

    {
      title: "LOCATION",
      field: "location",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.location}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.location = value;
            }}
          />
        );
      },
    },

    {
      title: "Note",
      field: "note",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.note}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            onBlur={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.note = value;
            }}
          />
        );
      },
    },
    {
      title: "Description",
      field: "itemDetails",
      filtering: false,
      render: (props, olddata) => {
        return (
          <button
            className="btn btn-info"
            onClick={(e) => {
              setItemSizeModalSetup(true);
              setModulValue(props.itemDetails);
            }}
          >
            {" "}
            <i className="fa fa-plus"></i>
          </button>
        );
      },
    },
  ];

  var columnsNew = [
    
    // {
    //   title: "Style",
    //   field: "style",
    // },
    
    {
      title: "Color/Model",
      field: "color",
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Item",
      field: "item",
    },

    {
      title: "PDM/Item Code",
      field: "itemCode",
      type: "text",
      wrap: true,
      grow: 7,
    },
    {
      title: "UOM",
      field: "uom",
    },

    {
      title: "Supplier",
      field: "supplier",
    },


    {
      title: "Item Colour",
      field: "itemcolor",
    },
    {
      title: "Item Width",
      field: "itemSize",
    },

    {
      title: "Previous Received",
      field: "previousReceived",
    },

   
    {
      title: "INV Unit Qty",
      field: "invoiceqty",
    },

    {
      title: "RCV Unit Qty",
      field: "receiveQty",
    },
    
    {
      title: "Currency",
      field: "currency",
    },

    {
      title: "Unit Price",
      field: "unitPrice",
    },

    {
      title: "Total Price",
      field: "totalPrice",
    },

    {
      title: "STORE",
      field: "store",
    },

    {
      title: "RACK",
      field: "rack",
    },
    {
      title: "BIN NO",
      field: "binno",
    },

    {
      title: "LOCATION",
      field: "location",
    },

    {
      title: "Note",
      field: "note",
    },
    // {
    //   title: "Description",
    //   field: "itemDetails",
    // },
  ];
  const AddItemToList = () => {
    // debugger;

    var datalist = [];
    var finalData = [...data];
    var finalData2 = [...data];
    if (selectedSupplier.value != 0) {
      finalData2.forEach((element) => {
        if (
          element.tableData.checked == true 
          // && parseInt(element.invUnitQty) > 0 &&
          // parseInt(element.rcvUnitQty) > 0
        ) {
          datalist.push(element);

          const index = data.findIndex((item) => element.sl === item.sl);

          data.splice(index, 1);
        }
      });

      if (datalist.length > 0) {
        var invoiceQty = 0.0;
        var receiveQty = 0.0;
       
        datalist.forEach((elecment) => {
          invoiceQty += parseFloat(elecment.invoiceqty);
        
          receiveQty += parseFloat(elecment.receiveQty);
          elecment.supplier = selectedSupplier.label;
          elecment.supplierid = selectedSupplier.value;
          elecment.buydate = bulkBuyDateLabel;
          elecment.store = selectedStore.label;
          elecment.storeid = selectedStore.value;
          setNewData((newData) => [elecment, ...newData]);
        });
        setTotalInvoiceQty(
          parseFloat(totalInvoiceQty) + parseFloat(invoiceQty)
        );
        setTotalReceiveQty(
          parseFloat(totalReceiveQty) + parseFloat(receiveQty)
        );
      
      
      }
    } else {
      toast.warn("Please select a value and required fields");
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...newData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);
    var invoiceQty = 0;
    var receiveQty = 0;
    var invoiceRoll = 0;
    var receiveRoll = 0;

    dataDelete.forEach((elecment) => {
      invoiceQty += elecment.invUnitQty;
      invoiceRoll += elecment.invRollQty;
      receiveQty += elecment.rcvUnitQty;
      receiveRoll += elecment.rcvRollQty;
    });

    setTotalInvoiceQty(invoiceQty);
    setTotalReceiveQty(receiveQty);
    setTotalInvoiceRoll(invoiceRoll);
    setTotalReceiveRoll(receiveRoll);

    setNewData([...dataDelete]);
    resolve();
  };

  const postAllData = async (masterData) => {
    debugger
    if (newData.length > 0 )  {
      var DetailArray = [];

      if (newData.length > 0) {
        newData.forEach((element) => {
          if (
            parseInt(element.receiveQty)  > 0  && element.tableData.checked == true && element.tableData.checked == true> 0
          ) {
            DetailArray.push({
              id : element.id,
              commonmasterid:  element.commonmasterid,
              requirementsheetdetailid: element.requirementsheetdetailid,
              itemid:  element.itemid,
              itemcolorid : element.itemcolorid,
              itemsizeid : element.itemsizeid,
              uomid : element.uomid,
              printtype : element.printtype,
              rackid: element.rackid,
              binno: element.binno,
              location: element.location,
              note: element.note,   
              invoiceqty: element.invoiceqty?element.invoiceqty:0,
              receivedqty: element.receiveQty?element.receiveQty:0,
              expiredate: expireDate,
              currencyid: element.currencyid?element.currencyid:0,
              washtypeid: element.washtypeid?element.washtypeid:0,
              unitprice: element.unitprice?element.unitprice:0,
              totalprice: element.totalprice?element.unitprice:0,
              active: 1,
              comments: '0',
              isclosed :'0',
              comments: '0',
              userid : globalValue.userid,
              adloginid : globalValue.adloginid,
            });
          }
        });
      }

      const masterData = {};
      masterData.id = parseInt(Id);
      masterData.buyerid = newData[0].buyerid;
      masterData.requirementsheetid = newData[0].requirementsheetdetailid;
      masterData.style = newData[0].style;
      masterData.itemtype = itemType;
      masterData.receivedate = receiveDate;
      masterData.invoiceno =  newData[0].invoiceno;
      masterData.supplierid = selectedSupplier.value;
      masterData.storeid = selectedStore.value;
      masterData.comments = comments;
      masterData.isclosed = 0;
      masterData.active = 1;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      instance
        .post("commonitem/CreateUpdateCommonItem", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          // setData(()=>[]);
          // setNewData(()=>[]);
         


          if (parseInt(vMasterId)) {
            toast.success(`Successfully Saved`);
           
            setTimeout(function () {
              backToList();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
          }
        });
    } else {
      // setSubmitBtnEnDis(false);
      toast.error(`Data Not Saved, Please select all the required fields and input Qty`);
    }
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  return (
    <>
     
     {data.length > 0 || newData.length > 0 ? (
  <div className="card">
  <div>
    <div
      className="card-body"
      style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
    >
      <div className="form-row pt-2">
        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label required">Buyer:</label>
            </div>
            <div className="col-md-8">
            <input
            readOnly
                type="text"
                style={inputStyle}
                name="itemType"
                id="itemType"
                //  value={data[0].buyer}
                 defaultValue={data[0].buyer}
                
                ref={register}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Requirement No:
              </label>
              <div className="col-md-8 ">
              <input
              readOnly
                type="text"
                style={inputStyle}
                name="itemType"
                id="itemType"
                 value={data[0].bom}
                 defaultValue={data[0].bom}
                // onChange={(e) => {
                //   setItemType(e.target.value);
                // }}
                ref={register}
              />
              </div>
            </div>
          </div>
        </div>
       

<div className="form-group col-md-3">
        <div className="form-horizontal">
          <div className="row form-group">
            <label className="col-md-4  control-label">Style:</label>
            <div className="col-md-8 ">
            <input
            readOnly
                type="text"
                style={inputStyle}
                name="itemType"
                id="itemType"
               
                defaultValue={data[0].style}
                // value={itemType}
                // onChange={(e) => {
                //   setItemType(e.target.value);
                // }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>

       

        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Item Type:</label>
            </div>
            <div className="col-md-8">
              <input
              
                type="text"
                style={inputStyle}
                name="itemType"
                id="itemType"
                defaultValue={data[0].itemType}
                value={itemType}
                onChange={(e) => {
                  setItemType(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>


      </div>
    </div>

    <div
      className="card-body"
      style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
    >
      <div className="form-row pt-2">
        

        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label required">
                Received Date:
              </label>
            </div>
            <div className="col-md-8">
              <input
                type="date"
                style={inputStyle}
                name="receiveDate"
                id="receiveDate"
                defaultValue={data[0].receiveDate}
                value={data[0].receiveDate}
                onChange={(e) => {
                  setReceiveDate(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">
              Expire Date:
              </label>
            </div>
            <div className="col-md-8">
              <input
                type="date"
                style={inputStyle}
                name="expireDate"
                id="expireDate"
                defaultValue={data[0].expiredate}
                value={data[0].expiredate}
                onChange={(e) => {
                  setExpireDate(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>


        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label required">
                Invoice/Challan No:
              </label>
            </div>
            <div className="col-md-8">
            <input
            readOnly
                type="text"
                style={inputStyle}
                name="invoiceno"
                id="invoiceno"
                defaultValue={data[0].invoiceno}
                value={data[0].invoiceno}
               
                ref={register}
              />
              
            </div>
          </div>
        </div>
       
        <div className="form-group col-md-3">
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


      </div>

      <div className="form-row pt-2">
      
      </div>
      <div className="form-row  pt-2">
        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label">Store:</label>
            </div>
            <div className="col-md-8 ">
              <Controller
                control={control}
                name="styleId"
                render={({ onChange, value, label, name, ref }) => (
                  <Select
                    classNamePrefix="select"
                    cacheOptions
                    defaultOptions
                    styles={{
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                        backgroundColor: "white",
                        color: "black",
                      }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={storeData ? storeData : []}
                    onChange={(val) =>
                      onChange(
                        (val.value, val.label),
                        loadRack(val.value),
                        setSelectedStore({
                          label: val.label,
                          value: val.value,
                        })
                       
                      )
                    }
                    value={{
                      label: selectedStore.label,
                      value: selectedStore.value,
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
            <div className="col-md-4 text-right">
              <label className="control-label">Remarks:</label>
            </div>
            <div className="col-md-8">
              <input
                type="text"
                style={inputStyle}
                name="comments"
                value={comments}
                defaultValue={data[0].comments}
                onChange={(e) => {
                  setComments(e.target.value);
                }}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-md-3">
          <div className="pull-left">
            {/* <button
              className="btn btn-primary"
              onClick={handleChangeItemGroup}
            >
              <i className="fa fa-search"> </i> Find
            </button> */}

            {/* <button className="btn btn-danger" onClick={resetForm}>
              <i className="fa fa-repeat"> </i> Reset
            </button> */}
            <button
              type="button"
              className="btn btn-info"
              onClick={backToList}
              data-toggle="tooltip"
              data-placement="Back"
              title="Close"
            >
              <i className="fa fa-arrow-left"> </i> Back
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

) : <LoaderBar />}



    

      {/* {data.length > 0 || newData.length>0?( */}
      {data.length > 0 || newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title="All Leagues"
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                options={{
                  filtering: true,
                   selection: true,      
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
                   // position: "sticky",   
                     color: "#000000",
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder"
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  
                  },
                 
                  width: "600px",
                  minBodyHeight: "500px",
                  maxBodyHeight: "700px",
                 //  overflowY: "inherit",
                 //  overflowX: "inherit",
                 //  actionsColumnIndex: -1,
                 //  addRowPosition: "first",
                 
                
                }}
              />
            </Grid>
          </Grid>

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    //  onClick={postAllData}
                    onClick={AddItemToList}
                    // disabled={planned === 0 ? false : true}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Add to List
                  </button>
                  {/* <button className="btn btn-danger" onClick={backToList}>
              <i className="fa fa-repeat"> </i> Reset
            </button> */}
                  {/* <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : isShow == false ? (
        <LoaderBar />
      ) : null}

      {newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Requirement List"
                // onSelectionChange={handleSelectChange}
                columns={columnsNew}
                data={newData}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  // filtering: true,
                  paging: false,

                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",

                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    color: "#000000",
                    height: 25,
                    padding: 2,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },
                  rowStyle: {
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

          <div>
            <div className="form-row">
              <div
                className="form-group col-md-6 "
                style={{ height: "40px", backgroundColor: "#1a8cff" }}
              >
                <div
                  className="pull-left"
                  style={{
                    marginRight: "1.5em",
                    marginTop: "10px",
                    height: "25px",
                    fontSize: "15px",
                    color: "White",
                    fontWeight: "bolder",
                  }}
                >
                  <label style={{ marginLeft: "40px" }}>
                    {" "}
                    Invoice Qty: {totalInvoiceQty}
                  </label>
                  <label style={{ marginLeft: "250px" }}>
                    {" "}
                    Receive Qty: {totalReceiveQty}
                  </label>
                
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={postAllData}

                    // disabled={planned === 0 ? false : true}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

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
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-12  control-label">
                        {modulValue}
                      </label>
                      {/* <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="number"
                          id="Width"
                          style={inputStyle}
                          name="Width"
                          placeholder="meter"
                        
                          ref={register({ required: true })}
                          
                        />
                        
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="danger"
              onClick={(e) => setItemSizeModalSetup(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}

export default CommonItemReceiveEdit;
