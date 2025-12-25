import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  BulkIDToStringFnCustom,
  RoundValueFn,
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
function StoreGoodsReceivedCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "37px",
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
  const [selectedSeason, setSelectedSeason] = useState([]);
  const [bulkSeason, setBulkSeason] = useState("0");
  const [bulkSeasonLabel, setBulkSeasonLabel] = useState("0");

  const [supplierNameOption, setSupplierNameOption] = useState();
  const [selectedSupplierName, setSelectedSupplierName] = useState({
    label: "",
    value: 0,
  });
  const [itemGroupOption, setItemGroupOption] = useState();
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: 0,
  });

  const [transporterOption, setTransporterOption] = useState([]);
  const [selectedTransporter, setSelectedTransporter] = useState({
    label: "",
    value: "",
  });

  const [coverVanOption, setCoverVanOption] = useState([]);
  const [selectedCoverVanNo, setSelectedCoverVanNo] = useState({
    label: "",
    value: "",
  });

  const [transportTypeData, setTransportTypeData] = useState([]);
  const [selectedTransportType, setSelectedTransportType] = useState({
    label: "",
    value: "",
  });

  const [bookingRefStatus, setBookingRefStatus] = useState([{
    label: "Yes",
    value: "1",
  },{
    label: "No",
    value: "2",
  }]);
  const [selectedBookingRefStatus, setSelectedBookingRefStatus] = useState({
    label: "",
    value: "",
  });
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);
    const [selectedInvoice, setSelectedInvoice] = useState({
      label: "",
      value: 0,
    });

  const [consignment, setConsignment] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [challanNo, setChallanNo] = useState("");
  const [itemName, setItemName] = useState("");
  const [receivedFromSeaAirLocal, setReceivedFromSeaAirLocal] = useState("");
  const [remarks, setRemarks] = useState("");

  const [buyDateOptions, setBuyDateOptions] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

  const [receivedDate, setReceivedDate] = useState(null);
  const [inventoryDate, setInventoryDate] = useState(null);
  const [inventoryRptHandoverDate, setInventoryRptHandoverDate] =
    useState(null);
  const [bomOption, setBomOption] = useState([]);
  const [selectedBom, setSelectedBom] = useState({ label: "", value: 0 });
  const [listData, setListData] = useState([]);

  
  const [bookingOption, setBookingOption] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState([]);
  const [bulkBooking, setBulkBooking] = useState("0");
  const [bulkBookingLabel, setBulkBookingLabel] = useState("0");
  const [bookingRefOption, setBookingRefOption] = useState([]);
  const [selectedBookingRef, setSelectedBookingRef] = useState({
        label: "",
        value: 0,
      });   

  const [data, setData] = useState([]);



  useEffect(() => {
    loadBuyerOptions();
    loadSupplierNameOptions();
    loadItemGroupNameOptions();
    loadTransporter();
    getDate();
  }, []);


  
    const loadGRNInvoiceOptions = ( BuyerId, season,inv) => {
      // setInvoiceDDLData([]);
  
      inv === undefined ? (inv = "undefined") : (inv = inv);
      debugger;
      return instance
        .post(
          `pi/get_pi_invoice/${encodeURIComponent(BuyerId)}/${encodeURIComponent(season)}/${encodeURIComponent( inv  )}`
        )
        .then((res) => setInvoiceDDLData(res.data.res));
    };


  
    const loadbomno = ( buyer, season, invoice) => {

      instance
  
        .post(
          `pi/get_pi_booking_ref/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}/${encodeURIComponent(invoice)}`
        )
        .then((res) => setBookingRefOption(res.data.res));
  
      // setData([]);
    };


  const get_transporttype = () => {
    instance
      .post(`Common/get_transporttype`)
      .then((res) => setTransportTypeData(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason([]);
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));

    instance
      .post(`Common/buyerwisebuydate/${
        encodeURIComponent(val)}`)
      .then((res) => setBuyDateOptions(res.data.res));
  };

  const loadTransporter = () => {
    // debugger;
    return instance
      .post(`CustomInformation/GetDropDownTransporter`)
      .then((res) => {
        setTransporterOption(res.data.res);
      });
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setReceivedDate(today);
    get_transporttype();
    // setInventoryDate(today);
  };

  const loadSupplierNameOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierNameOption(res.data.res));
    setSelectedSupplierName({ label: "", value: 0 });
    setData([]);
  };
  const loadItemGroupNameOptions = () => {
    instance
      .post("Common/GetDropDownItemGroup")
      .then((res) => setItemGroupOption(res.data.res));
    setItemGroupOption({ label: "", value: 0 });
    setData([]);
  };

  const handleChangeTransporter = (transporterId) => {
    var transporterId = transporterId;
    debugger;

    instance
      .post(`GoodsReceived/GetDropDownCoverVanForStr/${
        encodeURIComponent(transporterId)}`)
      .then((res) => {
        setCoverVanOption(res.data.res);
      });
  };

  const handleRowAdd = () => {
    debugger;
    var buyername = selectedBuyer.label ? selectedBuyer.label : 0;
    var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonname = bulkSeasonLabel ? bulkSeasonLabel : 0;
    // var seasonid = selectedSeason.value ? selectedSeason.value : 0;
    var suppliername = selectedSupplierName.label
      ? selectedSupplierName.label
      : 0;
    var supplierid = selectedSupplierName.value
      ? selectedSupplierName.value
      : 0;
    // var invoice = invoiceNo ? invoiceNo : "";
    var invoice = selectedBookingRefStatus.label =='Yes'? selectedInvoice.label: invoiceNo;
    var importDetailsId = selectedBookingRefStatus.label =='Yes'? selectedInvoice.value: '0';
    var bookingRef = selectedBookingRefStatus.label =='Yes'? selectedBookingRef.label: '';
    var bookingId = selectedBookingRefStatus.label =='Yes'?  selectedBookingRef.value: '';
    // bulkModel.toString() == "0" || bulkModel.toString() == ""
    //             ? "All Color/Model"
    //             : bulkModel.toString(),
    var challan = challanNo ? challanNo : "";
    var consignmentt = consignment ? consignment : "";
    var transportername = selectedTransporter.label
      ? selectedTransporter.label
      : 0;
    var transporterid = selectedTransporter.value
      ? selectedTransporter.value
      : 0;
    var coverVanId = selectedCoverVanNo.value ? selectedCoverVanNo.value : 0;
    var coverVanName = selectedCoverVanNo.label ? selectedCoverVanNo.label : "";
    var buydate = bulkBuyDateLabel ? bulkBuyDateLabel : "";
    var itemgroup = selectedItemGroup.label ? selectedItemGroup.label : 0;
    var itemgroupid = selectedItemGroup.value ? selectedItemGroup.value : 0;
    var itemname = itemName ? itemName : "";
    var receiveddate = receivedDate ? receivedDate : null;
    var bookingstatus = selectedBookingRefStatus.label;
    var transportTypeId = selectedTransportType.value
      ? selectedTransportType.value
      : 0;
    var transportTypeName = selectedTransportType.label
      ? selectedTransportType.label
      : "";
    var remark = remarks ? remarks : "";
    
    const tableRowData = {};
    setListData([]);

    if (selectedBuyer.value &&  seasonname !=0 && consignmentt && supplierid && invoice && challanNo && bookingstatus && itemname && itemgroupid && (
    selectedBookingRefStatus.label !== 'Yes' || 
    (selectedBookingRefStatus.label === 'Yes' && bookingId)
  )) {
      tableRowData.buyername = buyername;
      tableRowData.buyerid = buyerid;

      tableRowData.seasonname = seasonname;
      // tableRowData.seasonid = seasonid;

      tableRowData.suppliername = suppliername;
      tableRowData.supplierid = supplierid;

      tableRowData.invoice = invoice;
      tableRowData.challan = challan;

      tableRowData.consignment = consignmentt;

      tableRowData.transportername = transportername;
      tableRowData.transporterid = transporterid;

      tableRowData.covervanId = coverVanId;
      tableRowData.covervanName = coverVanName;
      // tableRowData.vehicleNo = vehicle;

      tableRowData.buydate = buydate;
      // tableRowData.challanno = challanno;

      tableRowData.itemgroup = itemgroup;
      tableRowData.itemgroupId = itemgroupid;

      tableRowData.itemname = itemname;
       tableRowData.bookingstatus = bookingstatus;
      tableRowData.receiveddate = receiveddate;
      // tableRowData.inventorydate = inventorydate;
      // tableRowData.inventoryRptHandoverDate = inventoryrptHandoverDate;
      // tableRowData.receivedFromSeaAirLocal = receivedfromSeaAirLocal;
      tableRowData.transporttypeId = transportTypeId;
      tableRowData.transporttypeName = transportTypeName;
      tableRowData.remarks = remark;
      tableRowData.bookingref = bookingRef;
      tableRowData.bookingid = bookingId;
       tableRowData.importDetailsId = importDetailsId;
      

      listData.push(tableRowData);

      setData([...data, ...listData]);
      // resetForm();
    } else {
      toast.error("Please Select all the required fields...!");
    }
  };

  var columns = [
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    //  {
    //   title: "Booking Status",
    //   field: "bookingstatus",
    //   // width: "5%",
    // },
    {
      title: "BUYER NAME",
      field: "buyername",
      // width: "5%",
    },
    {
      title: "SEASON NAME",
      field: "seasonname",
      // width: "5%",
    },
    {
      title: "SUPPLIER NAME",
      field: "suppliername",
      // width: "5%",
    },
    {
      title: "INVOICE NO",
      field: "invoice",
      // width: "5%",
    },
     {
      title: "Booking Ref",
      field: "bookingref",
      // width: "5%",
    },
    {
      title: "CHALLAN NO",
      field: "challan",
      // width: "5%",
    },
    {
      title: "CONSIGNMENT",
      field: "consignment",
      // width: "5%",
    },
    {
      title: "TRANSPORTER NAME",
      field: "transportername",
      // width: "5%",
    },
    {
      title: "COVER VAN NAME",
      field: "covervanName",
      // width: "5%",
    },
    // {
    //   title: "VEHICLE",
    //   field: "vehicle",
    //   // width: "5%",
    // },
    {
      title: "BUY DATE",
      field: "buydate",
      // width: "5%",
    },
    // {
    //   title: "CHALLAN NO",
    //   field: "challanno",
    //   // width: "5%",
    // },
    {
      title: "ITEM GROUP",
      field: "itemgroup",
      // width: "5%",
    },
    {
      title: "ITEM NAME",
      field: "itemname",
      // width: "5%",
    },
    {
      title: "RECEIVED DATE",
      field: "receiveddate",
      // width: "5%",
    },

    // {
    //   title: "INVENTORY DATE",
    //   field: "inventorydate",
    //   // width: "5%",
    // },
    // {
    //   title: "INVENTORY RPT HANDOVER DATE",
    //   field: "inventoryRptHandoverDate",
    //   // width: "5%",
    // },
    // {
    //   title: "RECEIVED FROM SEA/AIR/LOCAL",
    //   field: "receivedFromSeaAirLocal",
    //   // width: "5%",
    // },
    {
      title: "Transport Type Name",
      field: "transporttypeName",
      // width: "5%",
    },

    {
      title: "REMARKS",
      field: "remarks",
      // width: "5%",
    },
  ];

  const postAllData = () => {
    debugger;
    var responseCount = 0;
    if (data.length > 0) {
      data.forEach((elem) => {
        // if (elem.tableData.checked) {
        instance
          .post(
            "GoodsReceived/AddUpdateGoodsReceived",
            JSON.stringify({
              id: 0,
              buyerid: elem.buyerid,
              seasonname: elem.seasonname,
              supplierid: elem.supplierid,
              invoice: elem.invoice,
              challan: elem.challan,
              consignment: elem.consignment,
              transporterid: elem.transporterid,
              covervanId: elem.covervanId,
              buydate: elem.buydate,
              itemgroupId: elem.itemgroupId,
              itemname: elem.itemname,
              receiveddate: elem.receiveddate,
              transporttypeId: elem.transporttypeId,
              remarks: elem.remarks,
              bookingstatus:  elem.bookingstatus,
              bookingid: elem.bookingid,
              importDetailsId : elem.importDetailsId,
              active: 1,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
             
            })
          )
          .then((res) => {
            resetForm();
           
          });
      });
      debugger;
     
      resetForm();
      toast.success("Successfully Saved");
    } else {
      toast.error(`Data not found`);
    }
  };

  const resetForm = () => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason([]);
    setSupplierNameOption([]);
    setSelectedSupplierName({ label: "", value: 0 });

    setInvoiceNo("");
    setConsignment("");

    setTransporterOption([]);
    setSelectedTransporter({ label: "", value: 0 });

    setCoverVanOption([]);
    setSelectedCoverVanNo({ label: "", value: 0 });

    setVehicleNo("");
    setChallanNo("");

    setItemGroupOption([]);
    setSelectedItemGroup({ label: "", value: 0 });

    setItemName("");

    setReceivedFromSeaAirLocal("");

    setTransportTypeData([]);
    setSelectedTransportType({ label: "", value: 0 });

    setRemarks("");

    setBuyDateOptions([]);
    setSelectedBuyDate([]);
    setReceivedDate("");
    setInventoryDate("");
    setInventoryRptHandoverDate("");

    loadBuyerOptions();
    loadSupplierNameOptions();
    getDate();
    loadItemGroupNameOptions();
    loadTransporter();
    setSelectedBookingRefStatus({ label: "", value: 0 });
    setBulkBooking("0");
    setSelectedBooking([]);
    setData([]);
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
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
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
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                      />
                    )}
                    name="buyerid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

           

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Season :</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          // isMulti
                          // isDisabled={data.length>0 && true}
                          isClearable
                          className="basic-multi-select"
                          classNamePrefix="select"
                          options={seasonOption ? seasonOption : []}
                          value={selectedSeason}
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
                              setSelectedSeason(e);
                               setSelectedBookingRefStatus({ label: '',value: ''});
                                setSelectedInvoice({label: '',value: ''});
                                setInvoiceDDLData([]);
                              // var seasonGrp = BulkDataToStringFn(e, "value");
                              // var seasonLbl = BulkDataToStringFn(e, "label");
                              var seasonGrp = e.value;
                              var seasonLbl = e.label;
                              
                              setBulkSeason(seasonGrp);
                              setBulkSeasonLabel(seasonLbl);
                              setData([]);
                            } else {
                              setBulkSeason("0");
                              setSelectedSeason([]);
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

              <div className="form-group pull-right col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">Booking Status:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={bookingRefStatus}
                        onChange={(e) => {
                          onChange(e.label);
                          if(e.label=='Yes'){
                             loadGRNInvoiceOptions(selectedBuyer.value, selectedSeason.value, '0');  
                          }
                                        
                          setSelectedBookingRefStatus({
                            label: e.label,
                            value: e.value,
                          });

                        
                        }}
                        value={{
                          value: selectedBookingRefStatus.value,
                          label: selectedBookingRefStatus.label,
                        }}
                      />
                    )}
                    name="itemgroup"
                    control={control}
                  />
                </div>
              </div>
            </div>

            
 <div hidden={selectedBookingRefStatus.label =='Yes'?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Invoice:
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
                             
                              selectedBuyer.value,
                              selectedSeason.value,
                               val,
                            );
                          }
                        }}
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            loadbomno(selectedBuyer.value, selectedSeason.value, val.value),
                            setSelectedInvoice({
                              label: val.label,
                              value: val.value,
                            }),
                            // setData([]),
                         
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

             <div hidden={selectedBookingRefStatus.label =='Yes'?false:true} className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                    Booking Ref:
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
                        options={bookingRefOption ? bookingRefOption : []}
                        
                        onChange={(val) =>
                          onChange(
                            (val.label, val.value),
                            setSelectedBookingRef({
                              label: val.label,
                              value: val.value,
                            }),
                            // setData([]),
                         
                          )
                        }
                        value={{
                          label: selectedBookingRef.label,
                          value: selectedBookingRef.value,
                        }}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            {/* <div hidden={selectedBookingRefStatus.label =='Yes'?false:true} className="form-group col-md-3">
                          <div className="form-horizontal">
                            <div className="row form-group">
                              <label className="col-md-4 control-label required">Booking Ref.</label>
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
                                              : "0"
                                          );
                                        }
                                      }}
                                      onChange={(val) =>
                                        onChange(
                                          (val.label, val.value),
                                         
                                          setSelectedBom({
                                            label: val.label,
                                            value: val.value,
                                          }),
                                          setData([]),
                                        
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
            </div> */}

 {/* <div hidden={selectedBookingRefStatus.label =='Yes'?false:true} className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">Booking Ref :</label>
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
                          options={bookingOption ? bookingOption : []}
                          value={selectedBooking}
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
                              debugger
                              setSelectedBooking(e);
                             
                              var bookingRefVal = BulkIDToStringFnCustom(e, "value");
                              var bookingRefLbl = BulkDataToStringFnCustom(e, "label");
                              
                              setBulkBooking(bookingRefVal);
                              setBulkBookingLabel(bookingRefLbl);
                              setData([]);
                            } else {
                              setBulkBooking("0");
                              setSelectedBooking([]);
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
            </div> */}
           

            {/* <div className="form-group col-md-4" style={{background:"#00c4ff",padding:"7px 19px 0px 0px"}}>
              <div className="form-horizontal">
                <div className="row form-group">
                  <div className="col-lg-2 text-right">
                    <label className="control-label required">
                      Invoice:
                    </label>
                  </div>
                  <div className="col-lg-3">
                    <input
                      autocomplete="off"
                       readOnly={ data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="invoiceNo"
                      min="0"
                      step="0.01"
                      value={invoiceNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setInvoiceNo(e.target.value);
                      }}
                    />
                  </div>
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">
                      Challan No:
                    </label>
                  </div>
                  <div className="col-lg-4">
                    <input
                      autocomplete="off"
                       readOnly={data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="challanNo"
                      min="0"
                      step="0.01"
                      value={challanNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setChallanNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div> */}





            <div hidden={selectedBookingRefStatus.label =='Yes'?true:false} className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Invoice:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                       readOnly={ data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="invoiceNo"
                      min="0"
                      step="0.01"
                      value={invoiceNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setInvoiceNo(e.target.value);
                      }}
                    />
                  </div>
                 
                  
                </div>
              </div>
            </div>




            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                 
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Challan No:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                       readOnly={data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="challanNo"
                      min="0"
                      step="0.01"
                      value={challanNo}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setChallanNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Consignment:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                       readOnly={ data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="Consignment"
                      min="0"
                      step="0.01"
                      value={consignment}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setConsignment(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
        <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Supplier:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={supplierNameOption ? supplierNameOption : []}
                        onChange={(e) => {
                          setSelectedSupplierName({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedSupplierName.value,
                          label: selectedSupplierName.label,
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
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Transporter:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="transporter"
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
                        options={transporterOption ? transporterOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            setCoverVanOption([]),
                            setSelectedCoverVanNo({
                              value: "",
                              label: "",
                            }),
                            handleChangeTransporter(val.value),
                            setSelectedTransporter({
                              label: val.label,
                              value: val.value,
                            })
                          )
                        }
                        // onInputChange={(e, value) => {
                        //   if (value !== "") {
                        //     loadPo(e);
                        //   }
                        // }}
                        value={{
                          label: selectedTransporter.label,
                          value: selectedTransporter.value,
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
                  <label className="control-label">Cover Van No:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    control={control}
                    name="covervanno"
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
                        options={coverVanOption ? coverVanOption : []}
                        onChange={(val) =>
                          onChange(
                            (val.value, val.label),
                            //setPoOption([]),
                            //setSelectedPo({ label: "", value: "" }),

                            setSelectedCoverVanNo({
                              label: val.label,
                              value: val.value,
                            })

                            // setColorOption([]),
                            // setSelectedColor({ label: "", value: "" })
                          )
                        }
                        // onInputChange={(e, value) => {
                        //   if (value !== "") {
                        //     loadStyle(e);
                        //   }
                        // }}
                        value={{
                          label: selectedCoverVanNo.label,
                          value: selectedCoverVanNo.value,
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
                  <label className="col-md-4  control-label">Buy Date:</label>
                  <div className="col-md-8 ">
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
                          options={buyDateOptions ? buyDateOptions : []}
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Item Group:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemGroupOption}
                        onChange={(e) => {
                          setSelectedItemGroup({
                            label: e.label,
                            value: e.value,
                          });
                        }}
                        value={{
                          value: selectedItemGroup.value,
                          label: selectedItemGroup.label,
                        }}
                        // isDisabled={data.length > 0 && true}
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Item Name:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="itemname"
                      min="0"
                      step="0.01"
                      value={itemName}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setItemName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Received Date: </label>
                </div>
                <div className="col-lg-8">
                  <input
                    type="date"
                    style={inputStyle}
                    name="receiveddate"
                    id="receiveddate"
                    defaultValue={receivedDate}
                    value={receivedDate}
                    onChange={(e) => {
                      setReceivedDate(e.target.value);
                    }}
                    ref={register}
                  />
                </div>
              </div>
            </div>
           

            <div className="form-group pull-right col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Transport Type:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={transportTypeData}
                        onChange={(e) => {
                          onChange(e.label);

                          setSelectedTransportType({
                            label: e.label,
                            value: e.value,
                          });

                          // handleChangeBuyer(e.value);
                        }}
                        value={{
                          value: selectedTransportType.value,
                          label: selectedTransportType.label,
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

            


            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Remarks:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      // readOnly={data && data.length > 0 ? true : false}
                      type="text"
                      style={inputStyle}
                      name="remarks"
                      min="0"
                      step="0.01"
                      value={remarks}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setRemarks(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

           


            {/* <div className="form-group col-md-3">
              <div className="col-md-12 d-md-flex justify-content-md-end">
                <button
                  id="btnAddNew"
                  className="btn bg-primary text-white"
                  style={{ padding: "8px", marginRight: "260px" }}
                  type="button"
                  // onClick={handleRowAdd}
                >
                  <i className="fa fa-plus-circle"></i>Add List
                </button>
              </div>
            </div> */}
            <div  className={selectedBookingRefStatus.label =='Yes'?"form-group col-md-12":"form-group col-md-3"} >
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button className="btn btn-primary" onClick={handleRowAdd}>
                  <i className="fa fa-plus-circle"></i>Add To List
                </button>
                <button className="btn btn-danger" onClick={resetForm}>
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button className="btn btn-info" onClick={backToList}>
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
                {/* <button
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
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div>
          {/* <Grid container spacing={12}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Detail List"}
                icons={tableIcons}
                data={data}
                style={{
                  // whiteSpace: "pre",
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
                  toolbar: true,
                  search: true,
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
                  maxBodyHeight: "550px",
                  // overflowY: "inherit",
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
          </Grid> */}

          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title=""
                // onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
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
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "550px",
                  // minBodyHeight: "300px",
                  overflowY: "inherit",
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
                      onClick={postAllData}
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
    </>
  );
}
export default StoreGoodsReceivedCreate;
