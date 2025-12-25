import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ReportBaseURL from "src/axios/ReportUrl";

function InspectionList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };

  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });
  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const [data, setData] = useState([]);

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const [page, setPage] = useState(1);

const formatForInput = (date) => {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const formatForDisplay = (dateStr) => {
  // dateStr comes like "2025-09-05"
  const [yyyy, mm, dd] = dateStr.split("-");
  return `${dd}/${mm}/${yyyy}`;
};


  useEffect(() => {
    debugger
    loadBuyerOptions();
    initialLoadOptions();

   const today = new Date();
  const from = new Date(today);
  from.setDate(from.getDate() - 2);

  setFromDates(formatForInput(from));
  setToDates(formatForInput(today));
  onpageload();
    //  const today = new Date();
    // const formatDate = (date) => {
    //   const dd = String(date.getDate()).padStart(2, "0");
    //   const mm = String(date.getMonth() + 1).padStart(2, "0"); 
    //   const yyyy = date.getFullYear();
    //   return `${dd}/${mm}/${yyyy}`;
    // };

    // const from = new Date(today);
    // from.setDate(from.getDate() - 2);
    // setFromDates(formatDate(from));
    // setToDates(formatDate(today));
  }, [page]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };

  const loadBrand = (buyerId) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };

  const loadGRNInvoiceOptions = (inv, BuyerId, season) => {
    setInvoiceDDLData([]);

    inv === undefined ? (inv = "undefined") : (inv = inv);
    debugger;
    return instance
      .post(`Grn/grn_invoice_by_buyerid/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(season)}`)
      .then((res) => setInvoiceDDLData(res.data.res));
  };


  const onpageload = () => {
    debugger;
    setData([]);

    
const today = new Date();

    const formatDate = (date) => {
      const dd = String(date.getDate()).padStart(2, "0");
      const mm = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
      const yyyy = date.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    };
    const from = new Date(today);
    from.setDate(from.getDate() - 2);

    var FromDates = formatDate(from);
    var ToDates = formatDate(today);
    var BuyerId = selectedBuyer.value;
    var BrandId = selectedBrand.value ? selectedBrand.value : "0";
    var SeasonId = selectedSeason.value ? selectedSeason.value : "0";
    var InvoiceNo = selectedInvoice.value ? selectedInvoice.value : "0";
    var SupplierNo = selectedSupplier.value ? selectedSupplier.value : "0";

    if (FromDates && ToDates ) {
      debugger;
      return instance
        .post(
          `Grn/get_inspection_data/${
            encodeURIComponent(FromDates)}/${
              encodeURIComponent(ToDates)}/${
                encodeURIComponent(BuyerId)}/${
                  encodeURIComponent(BrandId)}/${
                    encodeURIComponent(SeasonId)}/${
                      encodeURIComponent(InvoiceNo)}/${
                        encodeURIComponent(SupplierNo)}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
          }
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };


  const getInspectionData = () => {
    debugger;
    setData([]);

    var FromDates = fromdates;
    var ToDates = todates;
    var BuyerId = selectedBuyer.value;
    var BrandId = selectedBrand.value ? selectedBrand.value : "0";
    var SeasonId = selectedSeason.value ? selectedSeason.value : "0";
    var InvoiceNo = selectedInvoice.value ? selectedInvoice.value : "0";
    var SupplierNo = selectedSupplier.value ? selectedSupplier.value : "0";

    if (fromdates && todates ) {
      debugger;
      return instance
        .post(
          `Grn/get_inspection_data/${
            encodeURIComponent(FromDates)}/${
              encodeURIComponent(ToDates)}/${
                encodeURIComponent(BuyerId)}/${
                  encodeURIComponent(BrandId)}/${
                    encodeURIComponent(SeasonId)}/${
                      encodeURIComponent(InvoiceNo)}/${
                        encodeURIComponent(SupplierNo)}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
          }
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };

  const resetForm = () => {
    setData([]);
    setFromDates("");
    setToDates("");
    // setBuyerOption([]);
    setSelectedBuyer({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setInvoiceDDLData([]);
    setSelectedInvoice({ label: "", value: 0 });
    setSupplierData([]);
    setSelectedSupplier({ label: "", value: 0 });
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

  const countPerPage = 15;
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("RequirementSheet/Str_RequirementSheet_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
       {
      title: "Inspection Date",
      field: "inspectiondate",
    },
    {
      title: "buyer",
      field: "buyername",
    },
    {
      title: "Season",
      field: "Season",
    },
     {
      title: "Invoice",
      field: "Invoice",
    },
     {
      title: "Consignment",
      field: "Consignment",
    },
    // {
    //   title: "Style",
    //   field: "Style",
    // },
    {
      title: "Item Color",
      field: "Color",
    },
      {
      title: "Item Code",
      field: "Color",
    },
    {
      title: "Supplier",
      field: "Supplier",
    },
   
    // {
    //   title: "Tot Roll",
    //   field: "TotalRoll",
    // },
    // {
    //   title: "Tot Roll Yds",
    //   field: "RollYds",
    // },
    // {
    //   title: "Inspect Roll",
    //   field: "InspectedRoll",
    // },

    // {
    //   title: "Inspect Yds",
    //   field: "InspectedYds",
    // },

    {
      title: "Status",
      field: "Status",
    },
    // {
    //   title: "Tot Fail Roll",
    //   field: "TotalFailRoll",
    // },
    // {
    //   title: "Faill Roll Yds",
    //   field: "FaillRollYds",
    // },
    {
      title: "Action",
      width: "250px",
      grow: 5,
      left: true,
      render: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              style={{ borderRadius: "4px" }}
              className="btn btn-info"
              onClick={() => handleViews(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Report"
            >
              <i className="fa fa-eye"></i>
            </button>
          </li>
        </ul>
      ),
      grow: 3,
    },
  ];

  const handleViews = (row) => {
    debugger;
    // var invoice = selectedInvoiceNo.label ?  selectedInvoiceNo.label : '0';
    // var style = selectedStyle.label ?  selectedStyle.label : '0';
    // var fabricColor = selectedItemCode.label ? selectedItemCode.label : '0';
    // var itemCode = selectedPdmItemCode.label ? selectedPdmItemCode.label : '0';
    // var itemName = selectedItemName.label ? selectedItemName.label : '0';

    var invoice = row.Invoice ? row.Invoice : "0";
    var style = row.Style ? row.Style : "0";
    var fabricColor = row.Color ? row.Color : "0";
    var itemCode = row.ItemCode ? row.ItemCode : "0";
    var itemName = row.ItemName ? row.ItemName : "0";

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "StoreRoom/InspectionDetails/InspectionDetails.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&invoice=" +
      invoice +
      "&style=" +
      style +
      "&fabricColor=" +
      fabricColor +
      "&itemCode=" +
      itemCode +
      "&itemName=" +
      itemName;

    /*var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';*/
    window.open(src, "_blank");
    window.focus();
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label  required">
                        From Date:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        value={fromdates}
                       
                        onChange={(e) => {
                          setFromDates(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">To Date:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="todate"
                        id="todate"
                        value={todates}
                        onChange={(e) => {
                          setToDates(e.target.value);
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
                              loadBrand(e.value);
                              handleChangeBuyer(e.value);
                              setSelectedInvoice({ label: "", value: "" });
                              loadGRNInvoiceOptions("0", e.value, "0");
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedSupplier({ label: "", value: 0 });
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
                {/* <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Brand:</label>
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
                            options={brandOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              setSelectedBrand({
                                label: e.label,
                                value: e.value,
                              });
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
                </div> */}

                <div className="form-group col-md-2">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">Season:</label>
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
                                // loadOrderType(selectedBuyer.value, e.value)
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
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
                                // refreshVreviousData(),
                                setSelectedInvoice({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setData([])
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
                  <div className="pull-left">
                    <button
                      className="btn btn-primary"
                      onClick={getInspectionData}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-search fa-sm"></i> Find
                    </button>
                    <button
                      style={{ borderRadius: "4px" }}
                      type="button"
                      className="btn btn-danger"
                      onClick={resetForm}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>

              <div className="form-row pt-2">
                
                
                {/* <div className="form-group col-md-3">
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
                </div> */}

              {/* <div className="form-group col-md-3">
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
                </div> */}

               
              </div>
            </div>
          </div>
        </div>

        {data.length > 0 && (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="Po List"
                  // onSelectionChange={handleSelectChange}
                  columns={columns}
                  data={data}
                  icons={tableIcons}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  options={{
                    // selection: true,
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
                      textTransform: "uppercase",
                    },
                    cellStyle: {
                      backgroundColor: "#05AABE",
                      color: "#fff",
                      height: 25,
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
                    actionsColumnIndex: -0,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
          </div>
        )}
      </div>
    </>
  );
}
export default InspectionList;
