import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import LoaderBar from "src/reusable/LoaderBar";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";
import { Button, Modal } from "react-bootstrap";
import TabPanel from "src/reusable/TabPanel";
import jsPDF from "jspdf";
import "jspdf-autotable";

function StoreGoodsReceivedList() {
  function a11yProps(index) {
    return {
      id: `full-width-tab-${index}`,
      "aria-controls": `full-width-tabpanel-${index}`,
    };
  }
  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const classes = useStyles();
  const theme = useTheme();
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [value, setValue] = useState(0);
  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [isPdfDisable, setIsPdfDisable] = useState(false);
  const [supplierOption, setSupplierOption] = useState();
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [challanOption, setChallanOption] = useState();
  const [selectedChallanNo, setSelectedChallanNo] = useState({
    label: "",
    value: 0,
  });
  const [itemSizeModalSetup, setItemSizeModalSetup] = useState(false);
  const [modulValue, setModulValue] = useState({});
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [selectedFromdate, setFromDate] = useState(null);
  const [selectedTodate, setToDate] = useState(null);
  const [inventoryDate, setInventoryDate] = useState(null);
  const [handoverDate, setHandoverDate] = useState(null);
  const [invoiceOption, setInvoiceOption] = useState();
  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });
  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);
  const [page, setPage] = useState(1);
  const countPerPage = 15;

  useEffect(() => {
    loadBuyerOptions();
    loadDataList(0, 1, value);
    loadSupplierOptions();
    GetUserDeletepermission();
    loadChallanNoOptions();
    loadInvoice("0");
    loadStoreTypeOptions();
  }, []);

  const loadChallanNoOptions = (date) => {
    instance
      .post(`GoodsReceived/GetDropDownChallanNo`)
      .then((res) => setChallanOption(res.data.res));
  };

  const loadSupplierOptions = () => {
    instance
      .post("GoodsReceived/GetDropDownSupplier")
      .then((res) => setSupplierOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (val) => {
    setSelectedSeason({ label: "", value: 0 });
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(val)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const updateHandoverAndBuyDate = (val) => {
    debugger;
    console.log(modulValue);

    instance
      .post(
        `Grn/update_inventory_handover_date/${encodeURIComponent(
          modulValue.invoice
        )}/${encodeURIComponent(modulValue.buyerid)}/${encodeURIComponent(
          modulValue.itemgroupId
        )}/${encodeURIComponent(inventoryDate)}/${encodeURIComponent(
          handoverDate
        )}`
      )
      .then((res) => {
        toast.success("Successfully Updated");
        setHandoverDate(null);
        setInventoryDate(null);
      });
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const handleDelete = (row) => {
    var finaldata = {};
    var finaldata = {
      id: row.id,
      isCheck: 0,
      ...globalValue,
    };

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
                  .post(
                    "GoodsReceived/DeleteGoodsReceived",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      loadDataList(0, page, value);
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
  };

  const getInventoryHandoverDate = (row) => {
    return instance
      .post(
        `Grn/get_inventory_handover_date/${encodeURIComponent(
          row.invoice
        )}/${encodeURIComponent(row.buyerid)}/${encodeURIComponent(
          row.itemgroupId
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setHandoverDate(result[0].InventoryHandoverDate);
        setInventoryDate(result[0].InventoryDate);
      });
  };

  const loadInvoice = (search) => {
    var search = search ? search : "0";
    instance
      .post(`Grn/grn_invoice/${encodeURIComponent(search)}`)
      .then((res) => setInvoiceDDLData(res.data.res));
  };



  const loadStoreTypeOptions = () => {
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const getPolyDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
  };

  const GetUserDeletepermission = async () => {
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const handleEdit = (id, inhousestatus,isdone) => {
   debugger
   if(inhousestatus==1){
    if(isdone==1){
   
     history.push({
      pathname: "/store/booking/grn-edit/" + id,
    });
    }else{
       history.push({
      pathname: "/store/booking/grn-create/" + id,
    });
    }

   }else{
    toast.error("Please Complete Goods Inhouse First")
   }
    
  };

  const [data, setData] = useState({});
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setSupplierOption([]);
    setSelectedSupplier({ label: "", value: "" });
    setChallanOption([]);
    setSelectedChallanNo({ label: "", value: "" });
    setSelectedItemGroup({ label: "", value: "" });
    setSelectedInvoice({ label: "", value: "" });
    setInvoiceDDLData([]);
    setFromDate("");
    setToDate("");
    loadSupplierOptions();
    loadChallanNoOptions();
    loadBuyerOptions();
    setData({});
    setPage(1);
    loadDataList(1, 1, value);
  };

  const pageChange = (page) => {
    setPage(page);
    loadDataList(0, page, value);
  };
  const handleChange = (event, newValue) => {
    setValue(newValue);
    setData({});
    setPage(1);
    loadDataList(0, 1, newValue);
  };
  const loadDataList = async (isReset, pageNumber, tabNumber) => {
    var data = {
      skip: (pageNumber - 1) * countPerPage + 1,
      take: countPerPage,
    };

    var param1 = selectedFromdate && isReset === 0 ? selectedFromdate : "0";
    var param2 = selectedTodate && isReset === 0 ? selectedTodate : "0";
    var param3 =
      selectedBuyer.value && isReset === 0 ? selectedBuyer.value : "0";
    var param4 =
      selectedSeason.label && isReset === 0 ? selectedSeason.label : "0";
    var param5 = (
      selectedInvoice.label && isReset === 0 ? selectedInvoice.label : "0"
    ).replace(/^\s+|\s+$/gm, "");
    var param6 =
      selectedItemGroup.value && isReset === 0 ? selectedItemGroup.value : "0";
    var param7 =
      selectedSupplier.value && isReset === 0 ? selectedSupplier.value : "0";
    var param8 = tabNumber;

    await instance
      .post(
        "GoodsReceived/GET_COM_PI_GRID/?param1=" +
          param1 +
          "&param2=" +
          param2 +
          "&param3=" +
          param3 +
          "&param4=" +
          param4 +
          "&param5=" +
          param5 +
          "&param6=" +
          param6 +
          "&param7=" +
          param7 +
          "&param8=" +
          param8,
        data
      )
      .then((res) => {
        setData(res.data.res);
        setCheckLengthForData(res.data.res ? res.data.res.items.length : 0);
      })
      .catch((err) => {
        setData({});
      });
  };

  const generatePDF = (data) => {
    const doc = new jsPDF();

    const columns = [
      { title: "SL", dataKey: "sl" },
      { title: "Buyer Name", dataKey: "buyer" },
      { title: "Season Name", dataKey: "season" },
       { title: "Year", dataKey: "year" },
      { title: "Style Name", dataKey: "style" },
      { title: "Invoice Date", dataKey: "invoicedate" },
      { title: "Invoice", dataKey: "invoiceno" },
     
    ];

    // Prepare rows data
    const rows = [];
    data.forEach((row, index) => {
      rows.push({
        sl: index + 1 || "",
        buyername: row.buyername || "",
        seasonname: row.seasonname || "",
        suppliername: row.suppliername || "",
        receiveddate: row.receiveddate || "",
        invoice: row.invoice || "",
        challan: row.challan || "",
        consignment: row.consignment || "",
        transportername: row.transportername || "",
        covervanName: row.covervanName || "",
        transporttypeName: row.transporttypeName || "",
        buydate: row.buydate || "",
        itemgroupname: row.itemgroupname || "",
        itemname: row.itemname || "",
      });
    });

    const margin = 20;
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    const title = "Goods Received List";
    const pageWidth = doc.internal.pageSize.width;
    const textWidth = doc.getTextWidth(title);
    const x = (pageWidth - textWidth) / 2;
    doc.text(title, x, margin);
    const totalColumns = columns.length;
    const availableWidth = pageWidth - 2 * margin;
    const columnWidth = availableWidth / totalColumns;

    doc.autoTable({
      columns,
      body: rows,
      margin: { top: 30 },
      columnStyles: columns.reduce((acc, column) => {
        acc[column.dataKey] = { cellWidth: columnWidth };
        return acc;
      }, {}),
      styles: {
        fontSize: 7, 
        cellPadding: 0.8, 
        lineColor: [44, 62, 80], 
        lineWidth: 0.05, 
      },
      headStyles: {
        fontSize: 7,
        fillColor: [41, 128, 185], 
        textColor: [255, 255, 255], 
        fontStyle: "bold", 
        cellPadding: 0.8, 
      },
      didPageContent: (data) => {
        doc.text(`Page ${data.pageNumber}`, 14, 15);
      },
    });

    doc.save("document.pdf");
  };

  const handleView = (tabNumber) => {
    var fromdate = selectedFromdate ? selectedFromdate : "0";
    var todate = selectedTodate ? selectedTodate : "0";
    var buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
    var season = selectedSeason.label ? selectedSeason.label : "0";
    var invoice = (selectedInvoice.label ? selectedInvoice.label : "0").replace(
      /^\s+|\s+$/gm,
      ""
    );
    var itemgroupId = selectedItemGroup.value ? selectedItemGroup.value : "0";
    var supplierId = selectedSupplier.value ? selectedSupplier.value : "0";

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/GoodsReceivedAll/GoodsReceivedAll.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&fromdate=" +
      fromdate +
      "&todate=" +
      todate +
      "&buyerId=" +
      buyerId +
      "&season=" +
      season +
      "&invoice=" +
      invoice +
      "&itemgroupId=" +
      itemgroupId +
      "&supplierId=" +
      supplierId +
      "&tabNumber=" +
      tabNumber;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

 

  var columns = [
    {
      name: "InHouse Status",
      selector: "isreceived",
      left: true,
      sortable: true,
      wrap: true,
      width: "150px",
      selector: (row) =>
        row.isreceived == 1 ? (
          <div
            style={{
              color: "blue",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Done
          </div>
        ) : (
          <div
            style={{
              color: "Red",
              fontSize: "15px",
              fontWeight: "Bold",
              backgroundColor: "rgb(234 228 237)",
              padding: "5px 5px 5px 5px",
              borderRadius: "4px",
              textOverflow: "initial",
            }}
          >
            Not Done
          </div>
        ),
    },
    {
      name: "buyer name",
      selector: "buyer",
      left: true,
      sortable: true,
      wrap: true,
      width: "150px",
    },
    {
      name: "season name",
      selector: "season",
      left: true,
      sortable: true,
      wrap: true,
      width: "130px",
    },
    
    {
      name: "Year",
      selector: "year",
      sortable: true,
      wrap: true,
     width: "80px",
    },
    {
      name: "supplier name",
      selector: "supplier",
      left: true,
      sortable: true,
      wrap: true,
      width: "200px",
    },

    {
      name: "Style",
      selector: "style",
      left: true,
      sortable: true,
      wrap: true,
      width: "400px",
    },
    {
      name: "Invoice",
      selector: "invoiceno",
      left: true,
      sortable: true,
      wrap: true,
      width: "200px",
    },
    {
      name: "Invoice Date",
      selector: "invoicedate",
      left: true,
      sortable: true,
      wrap: true,
      width: "110px",
    },
    
    {
      name: "ACTION",
      center: true,
      selector: (row) => (
        // <ul className="list-inline m-0">
        //   <li className="list-inline-item">
        //     <button
        //       className="btn btn-success btn-md rounded-0"
        //       onClick={() => handleEdit(row.id)}
        //       type="button"
        //       data-toggle="tooltip"
        //       data-placement="top"
        //       title="Edit"
        //     >

        //       <i className="fas fa-box-open"></i>
        //     </button>
        //    {isdeletePermit === true && (
        //       <button
        //         disabled={row.sendCartonStatus > 0 ? true : false}
        //         className="btn btn-danger btn-md rounded-0"
        //         onClick={() => handleDelete(row)}
        //         type="button"
        //         data-toggle="tooltip"
        //         data-placement="top"
        //         title="Delete"
        //       >
        //         <i className="fa fa-trash"></i>
        //       </button>
        //     )} 
            
        //   </li>
        // </ul>

        <button
  className="btn btn-success rounded-circle d-flex align-items-center justify-content-center"
  onClick={() => handleEdit(row.importdetailsid, row.isreceived, row.isdone)}
  type="button"
  style={{
    width: "40px",
    height: "40px",
    fontSize: "20px",
    padding: 0,
    lineHeight: "1"   
  }}
>
  <i
    className="fas fa-dolly"
    style={{ lineHeight: "1", marginTop: "-5px",marginLeft: "-5px" }} 
  ></i>
</button>


      ),
     width: "150px",
    },
  ];

  const AddNew = () => {
    history.push("/store/goods-received/goods-received-create");
  };

  

  return (
    <>
      <div>
        {/* <div
          className="col-md-2 p-0"
          style={{ marginTop: "-15px", marginBottom: "5px" }}
        >
          <button
            id="btnAddNew"
            className="btn btn-primary m-0"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
        <ToastLoad />
        <div className="card p-0 m-0 mb-2">
          <div>
            <div
              className="card-body pb-0"
              style={{ backgroundColor: "#b6e2b6" }}
            >
              <div className="form-row">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">From Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        // data-date-inline-picker="true"
                        style={inputStyle}
                        name="selectedFromdate"
                        id="selectedFromdate"
                        defaultValue={selectedFromdate}
                        value={selectedFromdate}
                        onChange={(e) => {
                          setFromDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">To Date: </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="selectedTodate"
                        id="selectedTodate"
                        defaultValue={selectedTodate}
                        value={selectedTodate}
                        onChange={(e) => {
                          setToDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              // loadInvoice('0',e.value,'0');
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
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

             
              
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">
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
                                // loadGRNInvoiceOptions(val,selectedBuyer.value,selectedSeason.label);
                                loadInvoice(val);
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                setSelectedInvoice({
                                  label: val.label,
                                  value: val.value,
                                })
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

              

                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Supplier:</label>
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
                            options={supplierOption}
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

                <div className="form-group col-md-2">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      disabled={data && data.length > 0}
                      onClick={() => {
                        setData({});
                        setPage(1);
                        loadDataList(0, 1, value);
                      }}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                   
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={classes.root}>
          <AppBar position="static" color="default">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="primary"
              textColor="primary"
              aria-label="full width tabs example"
            >
              <Tab style={{fontWeight:"bold", backgroundColor:"#d5c7c7", color:"red", fontSize:"14px"}} label="GRN Not Done" {...a11yProps(0)} />
              <Tab style={{fontWeight:"bold",backgroundColor:"#6d716d", color:"White", fontSize:"14px"}} label="GRN Done" {...a11yProps(1)} />
            </Tabs>
          </AppBar>

        

          <TabPanel value={value} index={0} dir={theme.direction}>
            {checkLengthForData > 0 ? (
              <Grid overflowY="auto" container spacing={0}>
                <Grid item xs={12}>
                  {data ? (
                    <DataTable
                      style={{ overflow: "auto" }}
                      title="Process Bulletin List"
                      // fixedHeader
                      // fixedHeaderScrollHeight="500px"
                      columns={columns}
                      data={data.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={data.totalCount}
                      paginationPerPage={countPerPage}
                      // touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => pageChange(page)}
                      customStyles={customStyles}
                      noHeader={true}
                      // key={page === 1 ? 1 : null}
                      //paginationCurrentPage={page}
                    />
                  ) : (
                    <LoaderBar />
                  )}
                  <br />
                </Grid>
              </Grid>
            ) : (
              <h1
                className="control-label text-center bg bg-info"
                style={{
                  fontSize: "30px",
                  padding: "15px",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                No Data Found !!
              </h1>
            )}
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            {checkLengthForData > 0 ? (
              <Grid overflowY="auto" container spacing={0}>
                <Grid item xs={12}>
                  {data ? (
                    <DataTable
                      style={{ overflow: "auto" }}
                      title="Process Bulletin List"
                      // fixedHeader
                      // fixedHeaderScrollHeight="500px"
                      columns={columns}
                      data={data.items}
                      highlightOnHover
                      pagination
                      paginationServer
                      paginationTotalRows={data.totalCount}
                      paginationPerPage={countPerPage}
                      // touchScrollEnabled={true}
                      paginationComponentOptions={{
                        noRowsPerPage: true,
                      }}
                      onChangePage={(page) => pageChange(page)}
                      customStyles={customStyles}
                      noHeader={true}
                      // key={page === 1 ? 1 : null}
                    />
                  ) : (
                    <LoaderBar />
                  )}
                  <br />
                </Grid>
              </Grid>
            ) : (
              <h1
                className="control-label text-center bg bg-info"
                style={{
                  fontSize: "30px",
                  padding: "15px",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                No Data Found !!
              </h1>
            )}
          </TabPanel>
        </div>

       
      </div>

     
    </>
  );
}
export default StoreGoodsReceivedList;
