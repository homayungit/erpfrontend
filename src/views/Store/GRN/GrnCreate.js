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
import ImageBaseURL from "src/axios/ImageUrl";
import { confirmAlert } from "react-confirm-alert";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,

  RoundValueFn,
} from "src/CommonFunction";
require("./styles.css");



// import { withStyles } from 'material-ui/styles';

function GrnCreate() {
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
    BuyerId,
    // BuyerName,
    SeasonId,
    BomId,
    // SeasonName,
    // StyleId,
    // StyleName,
    Invoice,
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
  const [selectedBom, setSelectedBom] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");
  const [bulkStyleLabel, setBulkStyleLabel] = useState("0");

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [itemOption, setItemOption] = useState();
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });

  const [receiveDate, setReceiveDate] = useState(null);
  const [invoiceDate, setInvoiceDate] = useState(null);

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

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

  const [transportTypeData, setTransportTypeData] = useState([]);
  const [selectedTransportType, setSelectedTransportType] = useState({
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
  const [vatModalShow, setVatModalShow] = useState(false);
  const [vatChallanDate, setVatChallanDate] =  useState("");
  const [vatChallanNo, setVatChallanNo] =  useState("");
  const [pictures, setPictures] = useState([]);

  useEffect(() => {
    initialLoadOptions();
    get_Str_Stores();
    handleChangeItemGroup()
   // GetByID(Invoice);
    loadStoreTypeOptions(0);
    getDate();
    loadBuyerOptions();
    loadCurrencyOptions();
  }, [Invoice]);


  const handleChangeUpload = (e) => {
    debugger;
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
        documentname: file.name,
        id: 0,
        active : 1
      });
    });

    setPictures([...pictures, ...tempArr]);
  };


  function deleteFile(e, data) {
    debugger;
    setVatModalShow(false);
    // return instance
    // .post(`sample/delete_documentDetails_by_id/${data.id}/${globalValue.userid}`)
    // .then((res) => {
    //   toast.success("Successfully Deleted")
    //   const s = pictures.filter((item, index) => index !== e);
    //   setPictures(s);
    // });

    confirmAlert({
      customUI: ({ onClose }) => {
        return (
          <div className="alert alert-success">
            <h1>Are you sure?</h1>
            <p>You want to delete this record?</p>
            <button className="btn btn-danger" onClick={()=>{onClose();  setVatModalShow(true);}}>
              No
            </button>{" "}
            <button
              className="btn btn-success"
              onClick={() => {
                setVatModalShow(true);
                instance
                  .post(
                    `Grn/delete_documentDetails_by_id/${encodeURIComponent(data.id)}/${encodeURIComponent(globalValue.userid)}`
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      const s = pictures.filter((item, index) => index !== e);
                      setPictures(s);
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
  }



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
    setInvoiceDate(today);
    get_washtype();
    get_transporttype();
    // setCurrentDate(today);
  };

  const handleChangeItemGroup = () => {
    setData([]);
    setTIsShow(false);
    debugger;
    if (
      Id
    ) {
      instance
        // .post(
        //   `Grn/grn_edit/${
        //       encodeURIComponent(BuyerId)}/${
        //       encodeURIComponent(SeasonId)}/${
        //       encodeURIComponent(BomId)}/${
        //       encodeURIComponent(Invoice)}`
        .post(
          `Grn/grn_edit/${
              encodeURIComponent(Id)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {

          

            setSelectedBuyer({
              label: result[0].buyer,
              value: result[0].BuyerId,
            });
            setSelectedSeason({
              label: result[0].season,
              value: result[0].SeasonId,
            });
            setSelectedStyle({
              label: result[0].StyleName,
              value: result[0].bomid,
            });
            setSelectedBom({
              label: result[0].bookingref,
              value: result[0].bomid,
            });
            setSelectedBuyDate({
              label: result[0].BuyDate,
              value: result[0].BuyDate,
            });
            setBulkBuyDate(result[0].BuyDate);
            setBulkBuyDateLabel(result[0].BuyDate);
            initialValue.invoiceNumber = result[0].InvoiceNo;
            initialValue.consignmentNumber = result[0].ConsignmentNo;
            setSelectedSupplier({
              label: result[0].supplier,
              value: result[0].SupplierId,
            });

            instance
            .post(
              `Grn/get_inventory_vat_details/${encodeURIComponent(result[0].inventorymasterid)}`     
            ).then((res)=>{
              var pic  = JSON.parse(res.data.res);
              if(pic){
                setPictures(pic) ;
                setVatChallanDate(pic[0].vatChallanDate?pic[0].vatChallanDate:'');
                setVatChallanNo(pic[0].vatChallanNo?pic[0].vatChallanNo:'');

                debugger;
                if (pic.length > 0) {
                  pic.forEach((elecment) => {
                    let form = new FormData();
                    form.append("id", 0);
                    form.append("inventorymasterid", result[0].inventorymasterid);
                    form.append("File", elecment.data);
                    form.append("vatfileurl", elecment.url);
                    form.append("documentname", elecment.documentname);
                    form.append("active", 1);
                    form.append("userid", globalValue.userid);
                    form.append("adloginid", globalValue.adloginid);
        
                    instance
                      .post(
                        `Grn/DownloadImageFromFtpServer/${encodeURIComponent(result[0].inventorymasterid)}/${encodeURIComponent(elecment.url)}`,
                        form
                      )
                      .then((response) => {
                        // resetForm();
                        console.log(response);
                      });
                  });
                }

              }
            })


            setTIsShow(true);
            setData(result);
            setData2(result);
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
      setSelectedItemGroup({ label: "", value: "" });
      setTIsShow(true);
    }
  };

  const get_Str_Stores = () => {
    instance
      .post(`Grn/get_Str_Stores`)
      .then((res) => setStoreData(res.data.res));
  };

  const get_Str_Rack = () => {
    instance.post(`Grn/get_Str_Rack`).then((res) => setRackData(res.data.res));
  };

  const onInputChange = (e) => {
    // debugger;
    setInitialData({ ...initialData, [e.target.name]: e.target.value });
  };

  const onChangeInvoice = (e) => {
    setData([]);
    setNewData([]);
    setSelectedItemGroup({
      label: "",
      value: "",
    });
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
  const loadStoreTypeOptions = (Id) => {
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const get_washtype = () => {
    instance
      .post(`Common/get_washtype`)
      .then((res) => setFabricWashTypeData(res.data.res));
  };

  const get_transporttype = () => {
    instance
      .post(`Common/get_transporttype`)
      .then((res) => setTransportTypeData(res.data.res));
  };

  // const GetByID = async (Invoice) => {
  //   debugger;
  //   return instance
  //     .post(`Grn/get_str_Grn_Edit_By_Invoice/${
  //       encodeURIComponent(Invoice)}`)
  //     .then((res) => {
  //       debugger;
  //       var result = JSON.parse(res.data.res);
  //       // seteditdata(result[0]);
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
  //       setSelectedBom({
  //         label: result[0].bom,
  //         value: result[0].bomid,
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
  //       initialValue.brandname = result[0].brandname;
  //       initialValue.orderType = result[0].orderType;

  //       setSelectedFabricWashType({
  //         label: result[0].WashTypeName,
  //         value: result[0].WashTypeId,
  //       });
  //       setSelectedTransportType({
  //         label: result[0].TransportTypeName,
  //         value: result[0].TransportTypeId,
  //       });
  //       setSelectedSupplier({
  //         label: result[0].SupplierName,
  //         value: result[0].SupplierId,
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
    setSelectedTransportType({ label: "", value: "" });
    setSelectedItemGroup({ label: "", value: "" });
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
      title: "Id",
      field: "sl",
      filtering: false,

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
    //   title: "Quotation Number",
    //   field: "quotationnumber",
    //   width: 150,
    // },
    {
      title: "Style  Number",
      field: "style",
      width: 250,
    },
    {
      title: "Color/Model",
      field: "color",
      width: "250px !important",
    },
    {
      title: "Item  Name",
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
      title: "Item Color Code",
      field: "itemColorCode",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Item Size",
      field: "itemSize",
      // filtering: false,
    },
    {
      title: "Gmt Size",
      field: "size",
      // filtering: false,
    },
    {
      title: "Order Qty",
      field: "orderQty",
      filtering: false,
    },

    {
      title: "Pre. Received",
      field: "previousReceived",
      filtering: false,
    },

    {
      title: "Required Qty",
      field: "requiredQty",
      filtering: false,
 
    },
    {
      title: "S / E",
      field: "se",
      filtering: false,
    },
    {
      title: "Booking Qty",
      field: "bookingQty",
      filtering: false,
    
    },
    {
      title: "INV Unit Qty",
      field: "invUnitQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            // autoFocus={props.invUnitQty == null ? "" : props.sl}
            style={inputStyle}
            id="myInput100"
            defaultValue={props.invUnitQty}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
            key={props.sl}
            min="0"
            // autocomplete="off"
            onChange={(e) => {
              // debugger;
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.invUnitQty = parseFloat(e.target.value);
                  element.rcvUnitQty = parseFloat(e.target.value);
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
      field: "rcvUnitQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            // autofocus
            style={inputStyle}
            // value={props.rcvUnitQty}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rcvUnitQty}
            key={props.sl}
            min="0"
            // autocomplete="off"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.rcvUnitQty = parseFloat(e.target.value);
                }
              });
              //  setData((data) => [...data])
            }}
          />
        );
      },
    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            // autofocus
            type="number"
            style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.invRollQty}
            key={props.sl}
            // value={props.invRollQty}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.invRollQty = parseFloat(e.target.value);
                  element.rcvRollQty = parseFloat(e.target.value);
                }
              });
            }}
          />
        );
      },
    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.rcvRollQty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.rcvRollQty = parseFloat(e.target.value);
                }
              });
            }}
          />
        );
      },
    },
    // {
    //   title: "Category Group",
    //   field: "itemgroupname",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Category",
      field: "category",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Placement",
      field: "placement",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Operation",
      field: "operation",
      width: 100,
    },
    // {
    //   title: "Order Group",
    //   field: "orderGroup",
    // },
    {
      title: "Po",
      field: "po",
      width: "250px !important",
    },
    
   
 
    {
      title: "UOM",
      field: "uom",
      filtering: false,
    },

    // {
    //   title: "Supplier",
    //   field: "supplier",
    // },

    // {
    //   title: "Unit Price",
    //   field: "unitPrice",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         onWheel={(e) => e.target.blur()}
    //         defaultValue={props.unitPrice}
    //         key={`${Math.floor(Math.random() * 1000)}-min`}
    //         min="0"
    //         step=".1"
    //         max="100"
    //         onBlur={(e) => {
    //           data.forEach((element) => {
    //             if (element.tableData.id === props.tableData.id) {
    //               element.unitPrice = parseFloat(e.target.value);
    //               element.totalPrice =
    //                 parseFloat(props.unitPrice) * parseInt(props.rcvUnitQty);
    //             }
    //           });

    //         }}
    //       />
    //     );
    //   },
    // },

    // {
    //   title: "Total Price",
    //   field: "totalPrice",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         readOnly
    //         type="number"
    //         style={inputStyle}
    //         defaultValue={props.totalPrice}
    //         min="0"
    //         key={`${Math.floor(Math.random() * 1000)}-min`}
    //       />
    //     );
    //   },
    // },

    // {
    //   title: "BIN NO",
    //   field: "binno",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="text"
    //         style={inputStyle}
    //         onWheel={(e) => e.target.blur()}
    //         defaultValue={props.binno}
    //         key={`${Math.floor(Math.random() * 1000)}-min`}
    //         onBlur={(e) => {
    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined
    //           ) {
    //             var value = 0;
    //           } else {
    //             value = e.target.value;
    //           }
    //           props.binno = value;
    //         }}
    //       />
    //     );
    //   },
    // },

    // {
    //   title: "LOCATION",
    //   field: "location",
    //   filtering: false,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="text"
    //         style={inputStyle}
    //         onWheel={(e) => e.target.blur()}
    //         defaultValue={props.location}
    //         key={`${Math.floor(Math.random() * 1000)}-min`}
    //         onBlur={(e) => {
    //           if (
    //             e.target.value == "" ||
    //             e.target.value == "undefined" ||
    //             e.target.value == undefined
    //           ) {
    //             var value = 0;
    //           } else {
    //             value = e.target.value;
    //           }
    //           props.location = value;
    //         }}
    //       />
    //     );
    //   },
    // },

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
    // {
    //   title: "Description",
    //   field: "itemDetails",
    //   filtering: false,
    //   // render: (props, olddata) => {
    //   //   return (
    //   //     <button
    //   //       className="btn btn-info"
    //   //       onClick={(e) => {
    //   //         setItemSizeModalSetup(true);
    //   //         setModulValue(props.itemDetails);
    //   //       }}
    //   //     >
    //   //       {" "}
    //   //       <i className="fa fa-plus"></i>
    //   //     </button>
    //   //   );
    //   // },
    // },

    {
      title: "Description",
      field: "itemDetails",
      width:200,
      render: rowData => (
          <div>
              <span  title={rowData.itemDetails}> { rowData.itemDetails && rowData.itemDetails.length > 20 ? `${rowData.itemDetails.substring(0, 20)}...` : rowData.itemDetails}</span>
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
      title: "Thread Shade",
      field: "threadShade",
      filtering: false,

  },
  {
      title: "Thread Finish",
      field: "threadFinish",
      filtering: false,
  },
  {
    title: "Item Measurement",
    field: "itemmeasurement",
    filtering: false,

},
{
    title: "FG Item Code",
    field: "fgitemcode",
    filtering: false,
},
  ];

  var columnsNew = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
    },
    {
      title: "Style",
      field: "style",
    },
    {
      title: "Color/Model",
      field: "color",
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
      title: "Item Colour",
      field: "itemcolor",
    },
    {
      title: "Item Color Code",
      field: "itemColorCode",
      width: "100px",
      paddingLeft: "5px"
    },
    {
      title: "Item Size",
      field: "itemSize",
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Order Qty",
      field: "orderQty",
    },

    {
      title: "Previous Received",
      field: "previousReceived",
    },

    {
      title: "Required Qty",
      field: "requiredQty",
    },
    {
      title: "INV Unit Qty",
      field: "invUnitQty",
    },

    {
      title: "RCV Unit Qty",
      field: "rcvUnitQty",
    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",
    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",
    },
    {
      title: "S / E",
      field: "se",
    },
    
    {
      title: "Category Group",
      field: "itemgroupname",
      width: "200px",
      paddingLeft: "5px"
    },
    {
      title: "Item Category",
      field: "category",
      width: "200px",
      paddingLeft: "5px"
    },
   
    {
      title: "Operation",
      field: "operation",
      width: 100,
    },
   
    {
      title: "Po",
      field: "po",
    },
   
   
    {
      title: "UOM",
      field: "uom",
    },

    {
      title: "Buydate",
      field: "buydate",
    },

   
    {
      title: "Note",
      field: "note",
    },
    {
      title: "Description",
      field: "itemDetails",
    },
    {
      title: "Item Measurement",
      field: "itemmeasurement",
      filtering: false,
  
  },
  {
      title: "FG Item Code",
      field: "fgitemcode",
      filtering: false,
  },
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
        var invoiceRoll = 0.0;
        var receiveRoll = 0.0;

        datalist.forEach((elecment) => {
          invoiceQty += parseFloat(elecment.invUnitQty);
          invoiceRoll += parseFloat(elecment.invRollQty);
          receiveQty += parseFloat(elecment.rcvUnitQty);
          receiveRoll += parseFloat(elecment.rcvRollQty);
          elecment.supplier = selectedSupplier.label;
          elecment.supplierid = selectedSupplier.value;
          elecment.buydate = bulkBuyDateLabel;
          elecment.store = selectedStore.label;
          elecment.storeid = selectedStore.value?selectedStore.value:0;
          setNewData((newData) => [elecment, ...newData]);
        });
        setTotalInvoiceQty(
          parseFloat(totalInvoiceQty) + parseFloat(invoiceQty)
        );
        setTotalReceiveQty(
          parseFloat(totalReceiveQty) + parseFloat(receiveQty)
        );
        setTotalInvoiceRoll(
          parseFloat(totalInvoiceRoll) + parseFloat(invoiceRoll)
        );
        setTotalReceiveRoll(
          parseFloat(totalReceiveRoll) + parseFloat(receiveRoll)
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


  const deleteGrn = (deletedData, resolve) => {
    const dataDelete = [...data];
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

    setData([...dataDelete]);
    resolve();

    instance
    .post(`Grn/delete_grn/${encodeURIComponent(deletedData.id)}`)
    .then((res) => {
      // setCompanyOption(res.data.res)
      toast.success("Successfully Deleted")

    });


  };

  // const postAllData = async (masterData) => {
  //   masterData.active = 1;
  //   masterData.ssogno = 0;
  //   masterData.storetypeid = selectedStoreType.value;
  //   console.log(data);
  //   var fdata = { ...masterData, ...globalValue };

  //   console.log(fdata);

  //   if (newData.length > 0) {
  //     var count = 0;
  //     var check = 0;
  //     newData.forEach((elecment) => {
  //       var ddata = { ...fdata, ...elecment };
  //       console.log(ddata);
  //       if (parseInt(elecment.rcvUnitQty) > 0 || elecment.id > 0) {
  //         instance
  //           .post(
  //             "Grn/Str_Inventorys_Insert",
  //             JSON.stringify({
  //               id: elecment.id,
  //               grnStyle : selectedStyle.label?selectedStyle.label:'0',
  //               bomid : selectedBom.value?selectedBom.value:'0',
  //               pino : '',
  //               requirementsheetdetailid: elecment.requirementsheetdetailid,
  //               transactiontype: elecment.transactiontype,
  //               invoiceno: initialData.invoiceNumber,
  //               storeid: elecment.storeid == "" ? 0 : elecment.storeid,
  //               rackid: elecment.rackid,
  //               binno: elecment.binno,
  //               location: elecment.location,
  //               note: elecment.note,
  //               invoiceqty: elecment.invUnitQty,
  //               invoicerollqty: elecment.invRollQty,
  //               invoicedate: invoiceDate,
  //               receiveddate: receiveDate,
  //               receivedqty: elecment.rcvUnitQty,
  //               receivedrollqty: elecment.rcvRollQty,
  //               currencyid: elecment.currencyid,
  //               consignmentno: initialData.consignmentNumber,
  //               challanno: initialData.challanNumber,
  //               lcno: initialData.lcNumber,
  //               washtypeid:
  //                 selectedFabricWashType.value == ""
  //                   ? 0
  //                   : selectedFabricWashType.value,
  //               trasnporttypeid:
  //                 selectedTransportType.value == ""
  //                   ? 0
  //                   : selectedTransportType.value,
  //               buyDate: elecment.buydate,
  //               unitPrice: elecment.unitPrice == null ? 0 : elecment.unitPrice,
  //               totalPrice:
  //                 elecment.totalPrice == null ? 0 : elecment.totalPrice,
  //               active: 1,
  //               supplierid: elecment.supplierid,
  //               userid: globalValue.userid,
  //               adloginid: globalValue.adloginid,
  //             })
  //           )
  //           .then((res) => {
  //             check = 1;

  //           })
  //           .catch((error) => console.log(error))
  //           .finally(reset());
  //       }

  //       count = count + 1;
  //       if (newData.length == count) {
  //         toast.success("Successfully saved");
  //         setData([]);
  //         setData2([]);
  //         setNewData([]);
  //         setTotalInvoiceQty(0);
  //         setTotalReceiveQty(0);
  //         setTotalInvoiceRoll(0);
  //         setTotalReceiveRoll(0);
  //       }
  //     });
  //   }
  // };


  const postAllData = async (masterData) => {
    // masterData.active = 1;
    // masterData.ssogno = 0;
    // masterData.storetypeid = selectedStoreType.value;
    // console.log(data);
    // var fdata = { ...masterData, ...globalValue };

    // console.log(fdata);

    debugger;
    var count = 0;
    var masterData = {};
     masterData.id = newData[0].inventorymasterid;
    masterData.bomid = 0;
    masterData.bookingref = '';
    masterData.pino = '';
    masterData.buyerid =  selectedBuyer.value?selectedBuyer.value:0;
    masterData.seasonid = selectedSeason.value?selectedSeason.value:0;
    masterData.invoiceno= initialData.invoiceNumber;
    masterData.consignment= initialData.consignmentNumber;
    masterData.supplierid= selectedSupplier.value?selectedSupplier.value:0;
    masterData.vatchallanno= vatChallanNo;
    masterData.vatchallandate= vatChallanDate?vatChallanDate:null;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.storetypeid = selectedStoreType.value;
    masterData.detailData = newData;
    var fdata = { ...masterData, ...globalValue };

    instance
    .post("Grn/Str_Inventory_Bulk_Insert", JSON.stringify(fdata))
    .then((res) => {

      var inventorymasterid = parseInt(res.data.res)
debugger
         if(inventorymasterid){

          sendGrnVatDataByKafka(inventorymasterid);
          sendGrnDataByKafka();

            pictures.forEach((elecment) => {
              count = count+1
              if(elecment.id ==0){
                let form = new FormData();
                form.append("id", 0);
                form.append("inventorymasterid", inventorymasterid);
                form.append("File", elecment.data);
                form.append("vatfileurl", elecment.url);
                form.append("documentname", elecment.documentname);
                form.append("active", elecment.active);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);
      
                instance
                  .post("Grn/CreateUpdateVatFileToFtpServer", form)
                  .then((response) => {
                  });
              }
              
            });
          if(pictures.length == count){
            var delayInMilliseconds = 1000;
            toast.success("Successfully Updated");
            setTimeout(function () {
            
              setData([]);
              setData2([]);
              setNewData([]);
              setTotalInvoiceQty(0);
              setTotalReceiveQty(0);
              setTotalInvoiceRoll(0);
              setTotalReceiveRoll(0);
            }, delayInMilliseconds);
          }
            
         
         }
    

      
    })
    .catch((error) => {
      // setIsSubmitDisabled(false);
    });
  };

  const sendGrnVatDataByKafka =  (inventorymasterid) => {
    debugger
          instance
        .post(
          `Grn/get_grn_vat_data_for_kafka/${encodeURIComponent(inventorymasterid)}`
            
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
        });
    
      }

  const sendGrnDataByKafka =  () => {
    debugger
          instance
        .post(
          `Grn/get_grn_details_for_kafka/${encodeURIComponent(newData[0].BuyerId)}/${encodeURIComponent(newData[0].SeasonId)}/${encodeURIComponent(newData[0].InvoiceNo.trim())}/${encodeURIComponent(initialData.consignmentNumber.trim())}`
            
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
        });
    
      }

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
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              {/* <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            handleChangeBuyer(e.value);
                            loadGRNInvoiceOptions(undefined,e.value)
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled
                     
                        />
                      )}
                      name="buyerid"
                      control={control}
                      ref={register({ required: true })}

                    
                    />
                  </div>
                </div>
              </div> */}
            
                       <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                    Buyer:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="invoiceNumber"
                      value={selectedBuyer.label}
                 
                      ref={register({ required: true })}
                    />
                    </div>
                    </div>
                    </div>

                    <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                    Season:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="buyer"
                      value={selectedSeason.label}
                 
                      ref={register({ required: true })}
                    />
                    </div>
                    </div>
                    </div>

                    <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                    Style:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="style"
                      value={selectedStyle.label}
                 
                      ref={register({ required: true })}
                    />
                    </div>
                    </div>
                    </div>
                    <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                    Booking Ref.
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="style"
                      value={selectedBom.label}
                 
                      ref={register({ required: true })}
                    />
                    </div>
                    </div>
                    </div>
                    
                     
                       {/* <div className="form-group col-md-2">
                          <p className="control-label text-center">Season: {selectedSeason.label}</p>
                        </div> */}
                       
                        {/* <div className="form-group col-md-2">
                          <p className="control-label text-center">Style: {selectedStyle.label}</p>
                        </div> */}
                        {/* <div className="form-group col-md-3">
                          <p className="control-label text-center">Bom No: {selectedBom.label}</p>
                        </div> */}
                        {/* <div className="form-group col-md-2">
                          <p className="control-label text-center">Buydate: {bulkBuyDate}</p>
                       </div> */}


                        
                        {/* <div className="form-group col-md-2">
                          <p className="control-label text-center">Order Group: {datalist?datalist.ordergroup:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">PO: {datalist?datalist.pono:''}</p>
                        </div>
                        <div className="form-group col-md-2">
                          <p className="control-label text-center">Color/Model: {datalist?datalist.model:''}</p>
                        </div> */}

              {/* <div className="form-group col-md-2">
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);
                              handleChangeStyle(e.value, "0", "0");
                              getBuyDate(e.value, "0");
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
                         
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              handleChangeStyleForOperation(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeStyle(
                                selectedSeason.value,
                                e.label,
                                "0"
                              );
                              getBuyDate(selectedSeason.value, e.label);
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                            isDisabled
                       
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Buy Date:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={() => (
                          <Select
                            isMulti
                   
                            isClearable
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={buydateOption ? buydateOption : []}
                            value={selectedBuyDate}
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
                                setSelectedBuyDate(e);
                                var buydateGrp = BulkDataToStringFn(e, "value");
                                var buydateLbl = BulkDataToStringFn(e, "label");
                                setBulkBuyDate(buydateGrp);
                                setBulkBuyDateLabel(buydateLbl);
                                setData([]);
                              } else {
                                setBulkBuyDate("0");
                                setBulkBuyDateLabel("0");
                                setSelectedBuyDate([]);
                                setData([]);
                              }
                            }}
                            isDisabled
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          <div
            className="card-body"
            style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
             
              {/* <div className="form-group col-md-3">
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
                             
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                          isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}

              {/* <div className="form-group col-md-3">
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
                      defaultValue={receiveDate}
                      onChange={(e) => {
                        setReceiveDate(e.target.value);
                      }}
                      ref={register}
                      isDisabled
                    />
                  </div>
                </div>
              </div> */}
             <div hidden={selectedBuyer.value==1?false:true} className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">
                    Buydate:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      readOnly
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="style"
                      value={bulkBuyDate}
                 
                      ref={register({ required: true })}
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
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="invoiceNumber"
                      value={initialData.invoiceNumber}
                      onChange={onChangeInvoice}
                      ref={register({ required: true })}
                    />
                     
                  </div>
                </div>
              </div>
              {/* <div hidden className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Invoice Date:</label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="invoiceDate"
                      id="invoiceDate"
                      defaultValue={invoiceDate}
                      onChange={(e) => {
                        setInvoiceDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div> */}

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">
                      Consignment No:
                    </label>
                  </div>
                  <div className="col-md-8">
                    <input
                      type="text"
                      style={inputStyle}
                      name="consignmentNumber"
                      value={initialData.consignmentNumber}
                      onChange={onInputChange}
                      ref={register({ required: true })}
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
                          isDisabled
                        />
                      )}
                      name="supplierid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div  className={selectedBuyer.value==1?"form-group col-md-12":"form-group col-md-3"} >
                <div className="pull-right">
                  {/* <button
                    className="btn btn-primary"
                    onClick={handleChangeItemGroup}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button> */}
                  <button
                        id="viewChanges"
                        type="button"
                         className="btn btn-light"
                         onClick={(e)=>{
                            setVatModalShow(true);
                         }}
                        data-placement="top"
                        title="View Changes"
                      >
                      <i className="fa fa-plus"></i>
                       VAT Details
                      </button>

                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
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


              {/* <div className="form-group col-md-3">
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
                          isDisabled
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}

            </div>

         
         
          </div>
        </div>
      </div>

      {/* {data.length > 0 || newData.length>0?( */}
      {data.length > 0 || newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
            <MaterialTable
                icons={tableIcons}
                title="GRN Item List"
                nodeRef={nodeRef}
                columns={columns}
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
                  filtering: true,
                  selection: true,

                  paging: false,

                  headerStyle: {
                    padding:"0px",
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    position: "sticky",
                    color: "#000000",
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },

                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },
                  filterCellStyle: {
                    position: "sticky",
                    top: 20,
                    background: "#f5f5f5",
                    zIndex: 999,
                  },
                  width: "600px",
                  maxBodyHeight: "500px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                
                editable={{
                
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        deleteGrn(deleteData, resolve,);
                        resolve();
                      }, 700);
                    }),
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
                className="form-group col-md-8 "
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
                  <label style={{ marginLeft: "120px" }}>
                    {" "}
                    Receive Qty: {totalReceiveQty}
                  </label>
                  <label style={{ marginLeft: "120px" }}>
                    {" "}
                    Invoice Roll Qty: {totalInvoiceRoll}
                  </label>
                  <label style={{ marginLeft: "120px" }}>
                    {" "}
                    Receive Roll Qty: {totalReceiveRoll}
                  </label>
                </div>
              </div>
              <div className="form-group col-md-4">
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


      <Modal
      show={vatModalShow}
       size="lg"
    >
      <Modal.Header closeButton style={{ backgroundColor: "rgb(5 140 17)" }}
        onClick={(e) => setVatModalShow(false)}
        
      >
        <Modal.Title>
          <h1 style={{ color: "white", fontWeight: "bold" }} className="text-center p-0">
            <u>Vat Details</u>
          </h1>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body >
      
  
      <div className="form-row pt-2">
             
               <div className="form-group col-md-5">
                 <div className="row">
                   <div className="col-lg-5 text-right">
                     <label className="control-label required">
                       Challan Date:{" "}
                     </label>
                   </div>
                   <div className="col-lg-7">
                     <input
                       type="date"
                       style={inputStyle}
                       name="vatChallanDate"
                       id="vatChallanDate"
                       defaultValue={vatChallanDate}
                       value={vatChallanDate || ""}
                       onChange={(e)=>{
                         setVatChallanDate(e.target.value)
                       }}
                       ref={register}
                     />
                   </div>
                 </div>
               </div>

               <div className="form-group col-md-5">
                 <div className="row">
                   <div className="col-lg-5 text-right">
                     <label className="control-label required">
                       Challan No:{" "}
                     </label>
                   </div>
                   <div className="col-lg-7">
                     <input
                       type="text"
                       style={inputStyle}
                       name="vatChallanNo"
                       id="vatChallanNo"
                       defaultValue={vatChallanNo}
                       value={vatChallanNo || ""}
                       onChange={(e)=>{
                         setVatChallanNo(e.target.value)
                       }}
                       ref={register}
                     />
                   </div>
                 </div>
               </div>

               <div className="form-group col-md-2">
                 <div className="row">
                   <div className="col-lg-5 text-right">
                   <label htmlFor="upload-button-3" style={{ border: "1px solid black", height: "35px", width: "100px", textAlign: "center", backgroundColor: "#5b5be3", color:"white", fontWeight:"bolder", borderRadius:"10px", paddingTop:"6px" }}>
                        Upload Files
                      </label>
                   </div>
                   
                 </div>
               </div>

               <div className="form-group col-md-12">
              
              <input
                multiple
                type="file"
                id="upload-button-3"
                accept="application/pdf"
                style={{ display: "none" }}
                onChange={(e) => {
                  handleChangeUpload(e);
                }}
              />

{pictures.length > 0
                ? pictures.map((imgurl, index) => (
                 
                    <div className="form-row pt-1">

                      <div className="form-group col-md-12">
                        <div className="row">

                          <div className="form-group col-md-2">

                            <button
                              style={{
                                padding: ".25rem .4rem",
                                fontSize: ".875rem",
                                lineHeight: "1.6",
                                borderRadius: ".2rem"
                              }}
                              // style={{ height: "5px", width: "5px" }}
                              className="btn btn-danger m-0 rounded-0"
                              onClick={() => deleteFile(index, imgurl)}
                              type="button"
                              data-toggle="tooltip"
                              data-placement="top"
                              title="Delete"
                            >
                              <i className="fa fa-trash"></i>
                            </button>
                          </div>

                          <div className="form-group col-md-9 " style={{ border: "2px solid black" }}>



                            <a
                              href={
                                imgurl.id
                                  ? ImageBaseURL + "SampleImages/" + imgurl.url
                                  : imgurl.url
                              }
                              download="Example-PDF-document"
                              target="_blank"
                              rel="noreferrer"
                            >
                              <img
                              style={{height:"40px"}}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL + "SampleImages/" + imgurl.url
                                    : imgurl.url
                                }
                                alt={imgurl.documentname}

                              />
                            </a>

                          </div>
                        </div>
                      </div>


                    </div>



                  ))
                : ""}

              <br />
            </div>

                     
      </div>
    
      </Modal.Body>
      <Modal.Footer>
      <Button variant="success" onClick={(e) => { 
        if(vatChallanDate&&vatChallanNo&&pictures.length>0){setVatModalShow(false)}
        else{toast.error("Please upload a file and provide all the required fields")} 
      ;}}>
          Add
        </Button>
        <Button variant="danger" onClick={(e) => { setPictures([]);setVatChallanNo("");setVatChallanDate("")}}>
          Reset
        </Button>
        <Button variant="primary" onClick={(e) => { setVatModalShow(false);}}>
          Close
        </Button>

      </Modal.Footer>
    </Modal>


    </>

    
  );
}

export default GrnCreate;
