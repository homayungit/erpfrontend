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
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  ColumnValueShowHide,
} from "src/CommonFunction";
import { Input } from "antd";
require("./styles.css");

function GrnEdit() {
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
  const { Id } = useParams();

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
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [isShow, setTIsShow] = useState(true);
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [orderTypeOption, setOrderTypeOption] = useState([]);
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "",
    value: 0,
  });
  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [bulkStyle, setBulkStyle] = useState("0");
  const [bulkStyleLabel, setBulkStyleLabel] = useState("0");
  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");
  const [itemOption, setItemOption] = useState();
  const [selectedItem, setSelectedItem] = useState({ label: "", value: 0 });
  const [bomOption, setBomOption] = useState([]);
  const [selectedBom, setSelectedBom] = useState({ label: "", value: 0 });
  const [receiveDate, setReceiveDate] = useState(null);
  const [invoiceDate, setInvoiceDate] = useState(null);
  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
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
  const [vatChallanDate, setVatChallanDate] = useState("");
  const [vatChallanNo, setVatChallanNo] = useState("");
  const [pictures, setPictures] = useState([]);
  const [consignmentData, setConsignmentData] = useState([]);
  const [selectedConsignment, setSelectedConsignment] = useState({
    label: "",
    value: 0,
  });

  useEffect(() => {
    initialLoadOptions();
    get_Str_Stores();
    GetByID(Id);
    loadStoreTypeOptions(Id);
    getDate();
    loadBuyerOptions();
    loadCurrencyOptions();
    loadbomno("0", "0", "0", "0");
  }, [Id]);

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
        active: 1,
      });
    });

    setPictures([...pictures, ...tempArr]);
  };

  function deleteFile(e) {
    debugger;
    const s = pictures.filter((item, index) => index !== e);
    setPictures(s);
    console.log(s);
  }

  const loadBrand = (buyerId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadOrderType = (buyer, season) => {
    setSelectedOrderType({ label: "", value: 0 });

    instance
      .post(
        `RequirementSheet/Get_ordertype_for_requirement/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setOrderTypeOption(res.data.res));
    // loadColor(buyer);
    setData([]);
  };

  const loadGRNInvoiceOptions = (inv, BuyerId, season) => {
    setInvoiceDDLData([]);

    inv === undefined ? (inv = "undefined") : (inv = inv);
    debugger;
    return instance
      .post(
        `Grn/get_invoice_for_grn/${encodeURIComponent(
          inv
        )}/${encodeURIComponent(BuyerId)}/${encodeURIComponent(season)}`
      )
      .then((res) => setInvoiceDDLData(res.data.res));
  };

  const loadConsignment = (inv, BuyerId, season) => {
    setConsignmentData([]);
    setSelectedConsignment({ label: "", value: "" });

    inv === undefined ? (inv = "undefined") : (inv = inv);
    debugger;
    return instance
      .post(
        `Grn/get_consignment_for_grn/${encodeURIComponent(
          inv
        )}/${encodeURIComponent(BuyerId)}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          setConsignmentData(res.data.res);
          setSelectedConsignment({
            label: result[0].label,
            value: result[0].value,
          });
        }
      });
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
    setSelectedStyle({ label: "", value: "" });
    setBulkStyle("0");
    setStyleOption([]);
    setSelectedBom({ label: "", value: 0 });
    setBomOption([]);

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);
    if (selectedBuyer.value == 1 || selectedBuyer.value == 64) {
      instance
        .post(
          `Grn/get_bom_buydate/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(season)}/${encodeURIComponent(style)}`
        )
        .then((res) => setBuyDateOption(res.data.res));

      setData([]);
    }
  };

  const loadInvoiceDetails = (season, invoice) => {
    setInitialData({ ...initialData, consignmentNumber: "" });
    setSelectedSupplier({ label: "", value: "" });

    instance
      .post(
        `Grn/get_invoice_details/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(invoice)}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          setInitialData({
            ...initialData,
            consignmentNumber: result[0].consignment,
          });
          setSelectedSupplier({
            label: result[0].supplier,
            value: result[0].supplierid,
          });
        }
      });

    setData([]);
  };

  const handleChangeStyle = (season, style, item) => {
    // setItemOption([]);
    setSelectedItem({ label: "", value: 0 });

    instance
      .post(
        `Grn/get_item_PDM/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(item)}`
      )
      .then((res) => setItemOption(res.data.res));

    setData([]);
  };

  // const loadbomno = (season, style) => {
  //   setSelectedBom({label:"", value:0});
  //   setBomOption([]);
  //   instance

  //     .post(
  //       `Grn/get_bomNo_for_grn/${
  //         encodeURIComponent(selectedBuyer.value)}/${
  //       encodeURIComponent(season)}/${
  //       encodeURIComponent(style)}`)
  //     .then((res) => setBomOption(res.data.res));

  //   setData([]);
  // };

  const loadbomno = (bookingRef, buyer, season, style) => {
    // setSelectedBom({label:"", value:0});
    // setBomOption([]);
    instance

      .post(
        `BomProcess/get_bookingRefNo_for_grn/${encodeURIComponent(
          bookingRef
        )}/${encodeURIComponent(buyer)}/${encodeURIComponent(
          season
        )}/${encodeURIComponent(style)}`
      )
      .then((res) => setBomOption(res.data.res));

    setData([]);
  };

  const loadbookingbuyerdetails = (bookingRef) => {
    // setSelectedBom({label:"", value:0});
    // setBomOption([]);
    instance

      .post(
        `BomProcess/get_bookingbuyerdetails_for_grn/${encodeURIComponent(
          bookingRef
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          if (!selectedBuyer.value) {
            setSelectedBuyer({
              value: result[0].buyerid,
              label: result[0].buyername,
            });
            loadGRNInvoiceOptions("0", result[0].buyerid, result[0].season);
          }
          if (!selectedSeason.value) {
            setSelectedSeason({
              value: result[0].seasonid,
              label: result[0].season,
            });
            loadGRNInvoiceOptions("0", result[0].buyerid, result[0].season);
          }
          if (!selectedStore.label) {
            setSelectedStyle({
              value: result[0].seasonid,
              label: result[0].style,
            });
          }
        }
      });

    setData([]);
  };

  const handleChangeSeason = (season, buydate) => {
    debugger;

    setSelectedStyle({ value: 0, label: "" });
    setSelectedItem({ value: 0, label: "" });
    setStyleOption([]);
    setSelectedBom({ label: "", value: 0 });
    setBomOption([]);

    var buyer = selectedBuyer.value;
    var ssn = season;
    var buydate = buydate ? buydate : "0";

    instance
      .post(
        `RequirementSheet/get_style_for_grn/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(ssn)}/${encodeURIComponent(buydate)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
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
    var vPoNo = selectedPo.label || "0";

    debugger;
    if (
      selectedInvoice.label &&
      initialData.consignmentNumber.trim() != "" &&
      (((selectedBuyer.value == 1 || selectedBuyer.value == 64) &&
        bulkBuyDateLabel != "0") ||
        selectedBuyer.value != 1 ||
        selectedBuyer.value != 64) &&
      selectedSeason.value &&
      selectedStyle.label
    ) {
      instance
        .post(
          `Grn/get_strRequisition_details_for_grn/${encodeURIComponent(
            selectedBuyer.value
          )}/${encodeURIComponent(selectedSeason.value)}/${
            selectedStyle.label == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedStyle.label)
          }/${
            selectedItem.label == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedItem.label)
          }/${
            selectedItemGroup.value
              ? encodeURIComponent(selectedItemGroup.value)
              : encodeURIComponent("0")
          }/${encodeURIComponent(
            selectedInvoice.label.trim()
          )}/${encodeURIComponent(bulkBuyDateLabel)}/${
            selectedOperation.label == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedOperation.label)
          }/${
            selectedBom.label
              ? encodeURIComponent(selectedBom.label)
              : encodeURIComponent("0")
          }/${
            selectedOrderType.label == ""
              ? encodeURIComponent("0")
              : encodeURIComponent(selectedOrderType.label)
          }/${encodeURIComponent(vPoNo)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setTIsShow(true);
            setData(result);
            setData2(result);
            // get_Str_Stores();
            get_Str_Rack();

            instance
              .post(
                `Grn/get_inventory_vat_details/${encodeURIComponent(
                  result[0].inventorymasterid
                )}`
              )
              .then((res) => {
                var pic = JSON.parse(res.data.res);
                if (pic) {
                  setPictures(pic);
                  setVatChallanDate(
                    pic[0].vatChallanDate ? pic[0].vatChallanDate : ""
                  );
                  setVatChallanNo(
                    pic[0].vatChallanNo ? pic[0].vatChallanNo : ""
                  );

                  debugger;
                  if (pic.length > 0) {
                    pic.forEach((elecment) => {
                      let form = new FormData();
                      form.append("id", 0);
                      form.append(
                        "inventorymasterid",
                        result[0].inventorymasterid
                      );
                      form.append("File", elecment.data);
                      form.append("vatfileurl", elecment.url);
                      form.append("documentname", elecment.documentname);
                      form.append("active", 1);
                      form.append("userid", globalValue.userid);
                      form.append("adloginid", globalValue.adloginid);

                      instance
                        .post(
                          `Grn/DownloadImageFromFtpServer/${encodeURIComponent(
                            result[0].inventorymasterid
                          )}/${encodeURIComponent(elecment.url)}`,
                          form
                        )
                        .then((response) => {
                          // resetForm();
                          console.log(response);
                        });
                    });
                  }
                }
              });
          } else {
            toast.warning("No Data Found");
            setTIsShow(true);
          }
        });
    } else {
      toast.warning(
        "Please select  all required field and A style or a Item group or a PDM"
      );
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
    debugger;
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
    debugger;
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

  const GetByID = async (Id) => {
    debugger;
    return instance
      .post(
        `Grn/get_strRequisition_by_masterid/${encodeURIComponent(
          Id ? Id : "0"
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
          seteditdata(result[0]);
          console.log(editdata);
        }
      });
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid: Yup.string(),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };

  const refreshVreviousData = () => {
    setNewData([]);
    setTotalInvoiceQty(0);
    setTotalReceiveQty(0);
    setTotalInvoiceRoll(0);
    setTotalReceiveRoll(0);
  };

  const getPoOptionData = (value) => {
    debugger;

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;

    instance
      .post(
        `Grn/get_requirement_po/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const handleChangeStyleForOperation = (value) => {
    debugger;
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Grn/get_operation_by_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        var operation = res.data.res;
        // operation.unshift({ value: 0, label: "All Operation" });
        setOperationValue(operation);
      });
  };

  const resetForm = (e) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedBom({ label: "", value: 0 });
    setBomOption([]);
    setSelectedOrderType({ label: "", value: 0 });
    setOrderTypeOption([]);
    setSelectedOperation({ label: "", value: 0 });
    setOperationValue([]);
    setInitialData({
      invoiceNumber: "",
      consignmentNumber: "",
      challanNumber: "",
      lcNumber: "",
    });
    setSelectedSupplier({ label: "", value: "" });
    setSelectedInvoice({ label: "", value: "" });
    setInvoiceDate([]);
    setSelectedStore({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });

    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);

    setSelectedStyle({ label: "", value: "" });
    setStyleOption([]);

    setSelectedItem({ label: "", value: "" });
    setSelectedFabricWashType({ label: "", value: "" });
    setSelectedTransportType({ label: "", value: "" });
    setSelectedItemGroup({ label: "", value: "" });
    setSelectedBuyDate([]);
    setBuyDateOption([]);
    setData([]);
    setData2([]);
    setNewData([]);
    setTIsShow(true);
    setTotalInvoiceQty(0);
    setTotalReceiveQty(0);
    setTotalInvoiceRoll(0);
    setTotalReceiveRoll(0);
    loadbomno("0", "0", "0", "0");
  };

  //--------------

  // const CustomHeader = ({ columns, filter, setFilter }) => {
  //   return (
  //     <Grid container spacing={1} style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 1000 }}>
  //       {columns.map((column) => (
  //         <Grid item xs={3} key={column.field}>
  //           <Input
  //             label={`Filter by ${column.title}`}
  //             variant="outlined"
  //             onChange={(e) => setFilter(column.field, e.target.value)}
  //             fullWidth
  //           />
  //         </Grid>
  //       ))}
  //     </Grid>
  //   );
  // };

  // const [filterValues, setFilterValues] = useState({});

  // const setFilter = (field, value) => {
  //   setFilterValues((prev) => ({
  //     ...prev,
  //     [field]: value,
  //   }));
  // };

  // const filteredData = data.filter(item => {
  //   return Object.entries(filterValues).every(([key, value]) =>
  //     item[key].toString().toLowerCase().includes(value.toLowerCase())
  //   );
  // });

  // ---------------

  var columns = [
    {
      title: "id",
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
      render: (row) => (
        <ColumnValueShowHide pValue={row.style} InitialShowDigit="20" />
      ),
      width: 150,
    },

    {
      title: "Color/Model",
      field: "color",
      width: 250,

      // width: "250px !important",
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
      width: 100,
      paddingLeft: "5px",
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
      width: 100,
    },

    {
      title: "Pre. Received",
      field: "previousReceived",
      filtering: false,
      width: 50,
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
            // autoFocus={props.invUnitQty == null?'': props.sl}
            style={inputStyle}
            id="myInput100"
            defaultValue={props.invUnitQty}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
            key={props.sl}
            min="0"
            onChange={(e) => {
              debugger;
              data.forEach((element) => {
                if (element.sl === props.sl) {
                  element.invUnitQty = parseFloat(e.target.value);
                  element.rcvUnitQty = parseFloat(e.target.value);
                }
              });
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
              //  setData((data) => [...data])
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
            // value={props.rcvRollQty}

            // onWheel={(e) => e.target.blur()}
            defaultValue={props.rcvRollQty}
            key={props.sl}
            min="0"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.rcvRollQty = parseFloat(e.target.value);
                }
              });
              //  setData((data) => [...data])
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
      paddingLeft: "5px",
    },
    {
      title: "Placement",
      field: "placement",
      width: "200px",
      paddingLeft: "5px",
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
      title: "PO",
      field: "po",
      width: "250px !important",
    },

    {
      title: "UOM",
      field: "uom",
      filtering: false,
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
    // {
    //   title: "Description",
    //   field: "itemDetails",
    //   filtering: false,

    // },
    // {
    //   title: "Actual Description",
    //   field: "actualdescription",
    //   filtering: false,
    // },

    {
      title: "Description",
      field: "itemDetails",
      width: 200,
      render: (rowData) => (
        <div>
          <span title={rowData.itemDetails}>
            {" "}
            {rowData.itemDetails && rowData.itemDetails.length > 20
              ? `${rowData.itemDetails.substring(0, 20)}...`
              : rowData.itemDetails}
          </span>
        </div>
      ),
    },

    {
      title: "Actual Description",
      field: "actualdescription",
      width: 200,
      render: (rowData) => (
        <div>
          <span title={rowData.actualdescription}>
            {" "}
            {rowData.actualdescription && rowData.actualdescription.length > 20
              ? `${rowData.actualdescription.substring(0, 20)}...`
              : rowData.actualdescription}
          </span>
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
      {
      title: "Tex",
      field: "texname",
      filtering: false,
    },
  ];

  var columnsNew = [
    {
      title: "Item",
      field: "item",
    },
    {
      title: "Style",
      field: "style",
      render: (row) => (
        <ColumnValueShowHide pValue={row.style} InitialShowDigit="20" />
      ),
    },
    {
      title: "Color/Model",
      field: "color",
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
      width: 100,
      paddingLeft: "5px",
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
      paddingLeft: "5px",
    },
    {
      title: "Item Category",
      field: "category",
      width: "200px",
      paddingLeft: "5px",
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
      {
      title: "Tex",
      field: "texname",
      filtering: false,
    },
  ];
  const AddItemToList = () => {
    debugger;

    var datalist = [];
    var finalData = [...data];
    var finalData2 = [...data];
    if (selectedSupplier.value != 0) {
      finalData2.forEach((element) => {
        if (
          element.tableData.checked == true &&
          parseInt(element.invUnitQty) > 0 &&
          parseInt(element.rcvUnitQty) > 0
        ) {
          datalist.push(element);

          const index = data.findIndex((item) => element.sl === item.sl);

          data.splice(index, 1);
        }
      });

      if (datalist.length > 0) {
        debugger;
        var invoiceQty = 0.0;
        var receiveQty = 0.0;
        var invoiceRoll = 0.0;
        var receiveRoll = 0.0;

        datalist.forEach((elecment) => {
          debugger;
          invoiceQty += parseFloat(elecment.invUnitQty);
          invoiceRoll += parseFloat(elecment.invRollQty);
          receiveQty += parseFloat(elecment.rcvUnitQty);
          receiveRoll += parseFloat(elecment.rcvRollQty);
          elecment.supplier = selectedSupplier.label;
          elecment.supplierid = selectedSupplier.value;
          elecment.invoiceno = selectedInvoice.label;
          elecment.consignmentno = selectedConsignment.label;
          elecment.buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
          elecment.seasonid = selectedSeason.value ? selectedSeason.value : 0;
          elecment.grnStyle = selectedStyle.label ? selectedStyle.label : "";
          elecment.buydate = bulkBuyDateLabel;
          elecment.style = selectedStyle.label ? selectedStyle.label : "";
          elecment.po = selectedPo.label ? selectedPo.label : elecment.po;
          elecment.bomid = selectedBom.value ? selectedBom.value : 0;
          elecment.bookingid = selectedBom.value ? selectedBom.value : 0;
          elecment.bom = selectedBom.label;
          elecment.store = selectedStore.label;
          elecment.storeid = selectedStore.value ? selectedStore.value : 0;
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

  const postAllData = async () => {
    debugger;
    var count = 0;
    var masterData = {};
    masterData.id = newData[0].inventorymasterid
      ? newData[0].inventorymasterid
      : 0;
    masterData.bomid = selectedBom.value ? selectedBom.value : 0;
    masterData.bookingref = selectedBom.label ? selectedBom.label : "";
    masterData.pino = "";
    masterData.buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    masterData.seasonid = selectedSeason.value ? selectedSeason.value : 0;
    masterData.invoiceno = selectedInvoice.label;
    masterData.consignment = selectedConsignment.label;
    masterData.supplierid = selectedSupplier.value ? selectedSupplier.value : 0;
    masterData.vatchallanno = vatChallanNo;
    masterData.vatchallandate = vatChallanDate ? vatChallanDate : null;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.storetypeid = selectedStoreType.value;
    masterData.detailData = newData;
    var fdata = { ...masterData, ...globalValue };

    console.log(fdata);

    instance
      .post("Grn/Str_Inventory_Bulk_Insert", JSON.stringify(fdata))
      .then((res) => {
        var inventorymasterid = parseInt(res.data.res);
        debugger;
        if (inventorymasterid) {
          sendGrnDataByKafka();
          sendGrnVatDataByKafka(inventorymasterid);

          pictures.forEach((elecment) => {
            count = count + 1;
            if (elecment.id == 0) {
              let form = new FormData();
              form.append("id", 0);
              form.append("inventorymasterid", inventorymasterid);
              form.append("File", elecment.data);
              form.append("vatfileurl", elecment.url);
              form.append("documentname", elecment.documentname);
              form.append("active", 1);
              form.append("userid", globalValue.userid);
              form.append("adloginid", globalValue.adloginid);

              instance
                .post("Grn/CreateUpdateVatFileToFtpServer", form)
                .then((response) => {
                  // resetForm();
                  // console.log(response);
                });
            }
          });

          if (pictures.length == count) {
            var delayInMilliseconds = 1000;
            toast.success("Successfully Saved");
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

    // if (newData.length > 0) {
    //   var count = 0;
    //   var check = 0;
    //   newData.forEach((elecment) => {
    //     var ddata = { ...fdata, ...elecment };
    //     console.log(ddata);
    //     if (parseInt(elecment.rcvUnitQty) > 0 || elecment.id > 0) {
    //       instance
    //         .post(
    //           "Grn/Str_Inventorys_Insert",
    //           JSON.stringify({
    //             id: elecment.id,
    //             buyerId :  selectedBuyer.value?selectedBuyer.value:0,
    //             brandId :  selectedBrand.value?selectedBrand.value:0,
    //             seasonId : selectedSeason.value?selectedSeason.value:0,
    //             orderType : selectedOrderType.label?selectedOrderType.label:'',
    //             grnStyle : elecment.style,
    //             bomid : elecment.bomid?elecment.bomid:0,
    //             pino : '',
    //             requirementsheetdetailid: elecment.requirementsheetdetailid,
    //             transactiontype: elecment.transactiontype,
    //             invoiceno: selectedInvoice.label,
    //             storeid: elecment.storeid == "" ? 0 : elecment.storeid,
    //             rackid: elecment.rackid,
    //             binno: elecment.binno?elecment.binno:'',
    //             location: elecment.location?elecment.location:'',
    //             note: elecment.note?elecment.note:'',
    //             invoiceqty: elecment.invUnitQty,
    //             invoicerollqty: elecment.invRollQty,
    //             invoicedate: invoiceDate,
    //             receiveddate: receiveDate,
    //             receivedqty: elecment.rcvUnitQty,
    //             receivedrollqty: elecment.rcvRollQty,
    //             currencyid: elecment.currencyid,
    //             consignmentno: initialData.consignmentNumber,
    //             challanno: initialData.challanNumber,
    //             lcno: initialData.lcNumber,
    //             washtypeid:
    //               selectedFabricWashType.value == ""
    //                 ? 0
    //                 : selectedFabricWashType.value,
    //             trasnporttypeid:
    //               selectedTransportType.value == ""
    //                 ? 0
    //                 : selectedTransportType.value,
    //             buyDate: elecment.buydate,
    //             unitPrice: elecment.unitPrice ? elecment.unitPrice  : 0,
    //             totalPrice:
    //               elecment.totalPrice ? elecment.totalPrice  : 0,
    //             active: 1,
    //             supplierid: elecment.supplierid,
    //             userid: globalValue.userid,
    //             adloginid: globalValue.adloginid,
    //           })
    //         )
    //         .then((res) => {

    //           check = 1;

    //         })
    //         .catch((error) => console.log(error))
    //         .finally(reset());
    //     }

    //     count = count + 1;
    //     if (newData.length == count) {

    //       sendGrnDataByKafka();
    //       toast.success("Successfully saved");
    //       setData([]);
    //       setData2([]);
    //       setNewData([]);
    //       setTotalInvoiceQty(0);
    //       setTotalReceiveQty(0);
    //       setTotalInvoiceRoll(0);
    //       setTotalReceiveRoll(0);
    //     }
    //   });
    // }
  };

  const sendGrnDataByKafka = () => {
    debugger;
    instance
      .post(
        `Grn/get_grn_details_for_kafka/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          selectedInvoice.label.trim()
        )}/${encodeURIComponent(initialData.consignmentNumber.trim())}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
      });
  };

  const sendGrnVatDataByKafka = (inventorymasterid) => {
    debugger;
    instance
      .post(
        `Grn/get_grn_vat_data_for_kafka/${encodeURIComponent(
          inventorymasterid
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
      });
  };

  const inputStyle = {
    width: "100%",
    height: "35px",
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
            className="form-row pt-2"
            // className="card-body"
            style={{ backgroundColor: "#b6e2b6" }}
          >
            {/* <div className="form-row pt-2"> */}

            <div className="form-group col-md-3">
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
                          loadbomno("0", e.value, "0", "0");
                          setData([]);
                          setData2([]);
                          setNewData([]);
                          loadBrand(e.value);
                          handleChangeBuyer(e.value);
                          setSelectedInvoice({ label: "", value: "" });
                          setInitialData({
                            ...initialData,
                            consignmentNumber: "",
                          });
                          setSelectedSupplier({ label: "", value: "" });
                          loadGRNInvoiceOptions("0", e.value, "0");
                          setBulkBuyDate("0");
                          setBulkBuyDateLabel("0");
                          setSelectedBuyDate([]);
                          setSelectedBuyer({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        // isDisabled={data.length>0 && true}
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={seasonOption}
                          onChange={(e) => {
                            setData([]);
                            setData2([]);
                            setNewData([]);
                            setSelectedInvoice({ label: "", value: "" });
                            setInitialData({
                              ...initialData,
                              consignmentNumber: "",
                            });
                            setSelectedSupplier({ label: "", value: "" });

                            loadbomno("0", selectedBuyer.value, e.value, "0");
                            if (
                              selectedBuyer.value != 1 &&
                              selectedBuyer.value != 64
                            ) {
                              handleChangeSeason(e.value, "0");
                            }

                            loadOrderType(selectedBuyer.value, e.value);

                            setSelectedSeason({
                              label: e.label,
                              value: e.value,
                            });
                            // handleChangeSeason(e.value);

                            handleChangeStyle(e.value, "0", "0");
                            getBuyDate(e.value, "0");
                            loadGRNInvoiceOptions(
                              "0",
                              selectedBuyer.value,
                              e.label
                            );
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                          // isDisabled={data.length>0 && true}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              hidden={
                selectedBuyer.value == 1 || selectedBuyer.value == 64
                  ? false
                  : true
              }
              className="form-group col-md-3"
            >
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Buy Date:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          // isMulti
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
                              // var buydateGrp = BulkDataToStringFn(e, "value");
                              // var buydateLbl = BulkDataToStringFn(e, "label");
                              var buydateGrp = e.value;
                              var buydateLbl = e.label;
                              handleChangeSeason(
                                selectedSeason.value,
                                buydateLbl
                              );
                              setBulkBuyDate(buydateGrp);
                              setBulkBuyDateLabel(buydateLbl);
                              setData([]);
                            } else {
                              setData([]);
                              setData2([]);
                              setNewData([]);
                              setBulkBuyDate("0");
                              setBulkBuyDateLabel("0");
                              setSelectedBuyDate([]);
                              setData([]);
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style:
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
                          options={styleOption}
                          onChange={(e) => {
                            loadbomno(
                              "0",
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.label
                            );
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
                            setSelectedPo({ label: "", value: "" });
                            getPoOptionData(e.value);
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Po No:</label>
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
                          options={poOption}
                          onChange={(e) => {
                            setSelectedPo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPo.value,
                            label: selectedPo.label,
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Booking Ref.</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="id"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.label}
                          options={[
                            { value: "0", label: "Select a Booking Ref" },
                            ...bomOption,
                          ]}
                          onInputChange={(val) => {
                            debugger;

                            if (val != "") {
                              loadbomno(
                                val ? val : "0",
                                selectedBuyer.value ? selectedBuyer.value : "0",
                                selectedSeason.value
                                  ? selectedSeason.value
                                  : "0",
                                selectedStyle.label ? selectedStyle.label : "0"
                              );
                            }
                          }}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              loadbookingbuyerdetails(val.label),
                              // refreshVreviousData(),
                              setSelectedBom({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([]),
                              setData2([]),
                              setNewData([])
                            )
                          }
                          value={{
                            label: selectedBom.label,
                            value: selectedBom.value,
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
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Invoice/Challan No:
                  </label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="id"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        classNamePrefix="select"
                        cacheOptions
                        defaultOptions
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.label}
                        options={invoiceDDLData ? invoiceDDLData : []}
                        onInputChange={(val) => {
                          if (typeof val === "string") {
                            loadGRNInvoiceOptions(
                              val,
                              selectedBuyer.value,
                              selectedSeason.label
                            );
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            refreshVreviousData(),
                            setSelectedInvoice({
                              label: val.label,
                              value: val.value,
                            }),
                            loadInvoiceDetails(selectedSeason.label, val.label),
                            loadConsignment(
                              selectedBuyer.value,
                              selectedSeason.label,
                              val.label
                            ),
                            setData([]),
                            setData2([]),
                            setNewData([])
                          )
                        }
                        value={{
                          label: selectedInvoice.label,
                          value: selectedInvoice.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div hidden className="form-group col-md-3">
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
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Consignment No:
                  </label>
                </div>
                <div className="col-md-8 ">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={consignmentData}
                        onChange={(e) => {
                          setSelectedConsignment({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedConsignment.value,
                          label: selectedConsignment.label,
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
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">
                    PDM/Item Code:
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
                          options={itemOption}
                          onChange={(e) => {
                            // handleChangeItemGroup(selectedItemGroup.value, e.label)
                            setSelectedItem({
                              label: e.label,
                              value: e.value,
                            });
                            // handleChangeStyle(selectedSeason.value, e.value,'0');
                          }}
                          value={{
                            value: selectedItem.value,
                            label: selectedItem.label,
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
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  onClick={handleChangeItemGroup}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-search"> </i>
                </button>

                <button
                  id="viewChanges"
                  type="button"
                  className="btn btn-light"
                  style={{ borderRadius: "4px" }}
                  onClick={(e) => {
                    setVatModalShow(true);
                  }}
                  data-placement="top"
                  title="View Changes"
                >
                  <i className="fa fa-plus"></i>
                  VAT Details
                </button>

                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat"> </i>
                </button>
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i>
                </button>
              </div>
            </div>

            {/* </div> */}
          </div>

          {/* <div
            className="form-row pt-2"
            style={{ backgroundColor: "#D3ECA7"}}
          >

            </div> */}
        </div>
      </div>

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
                    padding: "1PX",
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

      <Modal show={vatModalShow} size="lg">
        <Modal.Header
          closeButton
          style={{ backgroundColor: "rgb(5 140 17)" }}
          onClick={(e) => setVatModalShow(false)}
        >
          <Modal.Title>
            <h1
              style={{ color: "white", fontWeight: "bold" }}
              className="text-center p-0"
            >
              <u>Vat Details</u>
            </h1>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
                    onChange={(e) => {
                      setVatChallanDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-5">
              <div className="row">
                <div className="col-lg-5 text-right">
                  <label className="control-label required">Challan No: </label>
                </div>
                <div className="col-lg-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="vatChallanNo"
                    id="vatChallanNo"
                    defaultValue={vatChallanNo}
                    value={vatChallanNo || ""}
                    onChange={(e) => {
                      setVatChallanNo(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-5 text-right">
                  <label
                    htmlFor="upload-button-3"
                    style={{
                      border: "1px solid black",
                      height: "35px",
                      width: "100px",
                      textAlign: "center",
                      backgroundColor: "#5b5be3",
                      color: "white",
                      fontWeight: "bolder",
                      borderRadius: "10px",
                      paddingTop: "6px",
                    }}
                  >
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
                // accept="application/pdf"
                style={{ display: "none" }}
                onChange={(e) => {
                  handleChangeUpload(e);
                }}
              />

              {/* {pictures.length > 0
                ? pictures.map(
                  (imgurl, index) =>
                      <div className="form-row pt-1">
                        <div className="form-group col-md-12">
                          <div className="row">
                            <div className="form-group col-md-2">
                              <button
                                style={{
                                  padding: ".25rem .4rem",
                                  fontSize: ".875rem",
                                  lineHeight: "1.6",
                                  borderRadius: ".2rem",
                                }}
                                className="btn btn-danger m-0 rounded-0"
                                onClick={() => deleteFile(index)}
                                type="button"
                                data-toggle="tooltip"
                                data-placement="top"
                                title="Delete"
                              >
                                <i className="fa fa-trash"></i>
                              </button>
                            </div>

                            <div
                              className="form-group col-md-9"
                              style={{ border: "2px solid black" }}
                            >
                              <img
                               style={{height:'40px'}}
                                src={imgurl.url}
                                alt={imgurl.documentname}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                )
                : ""} */}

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
                                borderRadius: ".2rem",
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

                          <div
                            className="form-group col-md-9 "
                            style={{ border: "2px solid black" }}
                          >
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
                                style={{ height: "40px" }}
                                src={
                                  imgurl.id
                                    ? ImageBaseURL +
                                      "SampleImages/" +
                                      imgurl.url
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
          <Button
            variant="success"
            onClick={(e) => {
              if (vatChallanDate && vatChallanNo && pictures.length > 0) {
                setVatModalShow(false);
              } else {
                toast.error(
                  "Please upload a file and provide all the required fields"
                );
              }
            }}
          >
            Add
          </Button>
          <Button
            variant="danger"
            onClick={(e) => {
              setPictures([]);
              setVatChallanNo("");
              setVatChallanDate("");
            }}
          >
            Reset
          </Button>
          <Button
            variant="primary"
            onClick={(e) => {
              setVatModalShow(false);
            }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default GrnEdit;
