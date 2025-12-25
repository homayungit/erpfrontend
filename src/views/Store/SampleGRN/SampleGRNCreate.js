import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function SampleGRNCreate() {
  const { Id } = useParams();
  const [PatternId, setPatternId] = useState(null);

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
    padding: "0px",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  const [newData, setNewData] = useState([]);
  // first part
  const [uniqueData, setUniqueData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);
  const [materialDate, setMaterialDate] = useState(null);
  const [trackingNo, setTrackingNo] = useState(null);
  const [requisitionNo, setRequisitionNo] = useState(null);
  const [consignmentNo, setConsignmentNo] = useState(null);

  const [supplierData, setSupplierData] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: 0,
  });

  const [gmtSizeModalSetup, setGmtSizeModalSetup] = useState(false);
  const [rollData, setRollData] = useState([]);

  const [selectedSample, setSelectedSample] = useState({ label: "", value: 0 });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);

  const [r3ColorCodeOption, setR3ColorCodeOption] = useState([]);
  const [selectedR3ColorCode, setSelectedR3ColorCode] = useState({
    label: "",
    value: 0,
  });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [invoiceOption, setInvoiceOption] = useState([]);
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });

  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //   var username = decoded.fullname;

  //**************************** Image

  useEffect(() => {
    loadBuyerOptions();
    loadYear();
    //GetByID();
    initialLoadOptions();
    loadStrSmpBookingInvoiceno();
  }, []);

  const postSaveFn = () => {
    if (
      selectedInvoiceNo.label &&
      selectedSupplier.value &&
      selectedBuyer.value &&
      selectedYear.value &&
      selectedSeason.value &&
      // selectedStyle.value &&
      // selectedR3ColorCode.label &&
      // selectedColor.value &&
      gridDetailData.length > 0
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.buyerid = selectedBuyer.value;
      masterData.brandid = selectedBrand.value ? selectedBrand.value : 0;
      masterData.yearid = selectedYear.value;
      masterData.seasonid = selectedSeason.value;
      masterData.styleid = selectedStyle.value;
      masterData.r3code = selectedR3ColorCode.label;
      masterData.colorid = selectedColor.value;
      masterData.invoiceno = selectedInvoiceNo.label?selectedInvoiceNo.label:'';
      masterData.consignmentno = consignmentNo;
      masterData.supplierid = selectedSupplier.value;
      masterData.detailsData = gridDetailData;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "MaterialsReceive/CreateUpdateMaterialReceive",
          JSON.stringify(master)
        )
        .then((res) => {
          var delayInMilliseconds = 1000;
          toast.success("Successfully Saved");
          setTimeout(function () {
            setSelectedR3ColorCode({ value: 0, label: "" });
            setSelectedColor({ value: 0, label: "" });
            setConsignmentNo("");
            setUniqueData([]);
            setGridDetailData([]);
            // backToList();
          }, delayInMilliseconds);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select all the Required fields");
    }
  };

  const initialLoadOptions = () => {
    instance
      .post("Common/GetDropDownItemSupplier")
      .then((res) => setSupplierData(res.data.res));
  };

  // ********************Accessorise

  var addToListColumns = [
    // {
    //   title: "Item Group",
    //   field: "itemname",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    {
      title: "Item Category",
      field: "itemcategoryname",
      width: "200px",
      paddingLeft: "5px",
    },
     {
      title: "Smp Req. Number",
      field: "samplerequisition",
      width: "200px",
      paddingLeft: "5px",
    },
     {
      title: "Style",
      field: "style",
      width: "200px",
      paddingLeft: "5px",
    },
     {
      title: "Gmt Color",
      field: "gmtcolor",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Item Type",
      field: "itemtype",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Placement/Part",
      field: "placement_partname",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Fab. Grid value/Color Name",
      field: "fabgridvalue_colorname",
      width: "200px",
      paddingLeft: "5px",
    },

    // {
    //   title: "DSM Code",
    //   field: "dsmcode",
    //   width: "200px",
    //   paddingLeft: "5px",
    // },

    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: "200px",
      paddingLeft: "5px",
    },

    {
      title: "Component/ Description",
      field: "component_description",
      width: "200px",
      paddingLeft: "5px",
    },
    // {
    //   title: "Gmt Size",
    //   field: "gmtSize",
    //   width: "200px",
    //   paddingLeft: "5px",
    // },
    {
      title: "Item Size",
      field: "itemSize",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Booking Cons.",
      field: "bookingconsumption",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Booking Qty",
      field: "bookingqty",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Required Qty",
      field: "requiredqty",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "UOM",
      field: "uom",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Total Rcv",
      field: "totalqty",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Total Roll",
      field: "totalroll",
      width: "200px",
      paddingLeft: "5px",
    },
    {
      title: "Inv. Qty",
      field: "invoiceqty",
      width: "250px",
      paddingLeft: "0px",
      paddingRight: "0px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.invoiceqty}
            key={props.materialcollectiondetailsid}
            min="0"
            onChange={(e) => {
              props.invoiceqty = parseFloat(e.target.value);
            }}
          />
        );
      },
    },
    {
      title: "RCV Qty",
      field: "receiveqty",
      width: "250px",
      paddingLeft: "0px",
      paddingRight: "0px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.receiveqty}
            key={props.materialcollectiondetailsid}
            min="0"
            onChange={(e) => {
              props.receiveqty = parseFloat(e.target.value);
            }}
          />
        );
      },
    },
    {
      title: "Inv. Roll",
      field: "invoiceroll",
      width: "250px",
      paddingLeft: "0px",
      paddingRight: "0px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.invoiceroll}
            key={props.materialcollectiondetailsid}
            min="0"
            onChange={(e) => {
              props.invoiceroll = parseFloat(e.target.value);
            }}
          />
        );
      },
    },
    {
      title: "RCV Roll",
      field: "receiveroll",
      width: "250px",
      padding: "1px",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.receiveroll}
            key={props.materialcollectiondetailsid}
            min="0"
            onChange={(e) => {
              props.receiveroll = parseFloat(e.target.value);
            }}
          />
        );
      },
    },

    // {
    //   title: "Size List",
    //   field: "sizelist",
    //   width: "200px",
    //   paddingLeft: "5px"
    // },
    // {
    //   title: "Comments/ Remarks",
    //   field: "remarks",
    //   width: "200px",
    //   paddingLeft: "5px"
    // }
  ];

  const backToList = () => {
    history.goBack();
    reset();
  };

  const resetForm = (e) => {
    setSelectedSupplier({ value: 0, label: "" });
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);
    setTrackingNo("");
    setConsignmentNo("");
    setMaterialDate(null);
    setGridDetailData([]);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const loadBuyerOptions = () => {
    instance
      .post("sample/get_all_buyerlist")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (buyer, year) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    var buyer = buyer;
    var year = year;
    instance
      .post(
        `sample/get_all_seasonbybuyer_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(year)}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post(`Common/Get_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadYear = () => {
    debugger;
     var currentYear = new Date().getFullYear();
   // var currentYear = 2024;
    var yearVal = 0;
    instance.post("sample/get_year").then((res) => {
      setYearOption(res.data.res);
      var details = res.data.res;

      var year = details.filter((x) => x.label == currentYear);
      yearVal = year[0].value;
      setSelectedYear({ label: currentYear, value: yearVal });
    });
  };

  const handleChangeSeason = (buyer, brand, season, sampletype) => {
    setSelectedStyle([]);
    setStyleOption([]);
    setSelectedR3ColorCode({ label: "", value: 0 });
    setR3ColorCodeOption([]);
    setSelectedColor({ label: "", value: 0 });
    setColorOption([]);

    instance
      .post(
        `sample/get_all_stylelist/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          brand
        )}/${encodeURIComponent(sampletype)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadR3ColorCode = (buyer, season, style, search) => {
    debugger;
    instance
      .post(
        `materialcollection/get_gmtr3_colorcode/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(search)}`
      )
      .then((res) => setR3ColorCodeOption(res.data.res));
  };

  const loadStrSmpBookingInvoiceno = () => {
    debugger;
    instance
      .post(`materialcollection/get_str_smp_booking_invoiceno`)
      .then((res) => {
        setInvoiceOption(res.data.res);
      });
  };

  const loadStrSmpBookingInvoiceDetails = (value) => {
    debugger;
    instance
      .post(
        `materialcollection/get_str_smp_booking_invoice_details/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result != null) {
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].SeasonId,
          });
          setSelectedStyle({
            label: result[0].StyleName,
            value: result[0].StyleId,
          });
          setSelectedR3ColorCode({
            label: result[0].ModelCode,
            value: result[0].ModelCode,
          });
          setSelectedColor({
            label: result[0].GmtColor,
            value: result[0].GmtColorId,
          });
          setConsignmentNo(result[0].ConsignmentNo);
          setSelectedSupplier({
            label: result[0].SupplierName,
            value: result[0].SupplierId,
          });
          setSelectedYear({
            label: result[0].YearName,
            value: result[0].YearId,
          });
        }
      });
  };

  const loadGmtColor = (
    buyerid,
    brandid,
    yearid,
    seasonid,
    styleid,
    r3code
  ) => {
    debugger;
    instance
      .post(
        `materialcollection/get_sample_requisition_color/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(brandid)}/${encodeURIComponent(
          yearid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(r3code)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadDetailsData = () => {
    debugger;
    var buyerid = selectedBuyer.value;
    var yearid = selectedYear.value || "0";
    var seasonid = selectedSeason.value;
    var invoiceno = selectedInvoiceNo.label || "0";
    var supplierid = selectedSupplier.value || "0";

    if (invoiceno && buyerid && yearid && seasonid && supplierid) {
      instance
        .post(
          `materialcollection/get_material_list_for_grn/${encodeURIComponent(
            invoiceno
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            yearid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            supplierid
          )}/${encodeURIComponent('0')}/${encodeURIComponent(
            '0'
          )}/${encodeURIComponent('0')}/${encodeURIComponent(
            '0'
          )}/${encodeURIComponent('0')}`
        )
        .then((res) => {
          debugger;

          var result = JSON.parse(res.data.res);
          if (result) {
            var detailsData = result[0].detailsdata;
            const unique = detailsData.filter(
              (elem, index) =>
                detailsData.findIndex((obj) => obj.itemname == elem.itemname) ==
                index
            );
            var sortData = unique.sort((a, b) => a.itemid - b.itemid);
            setUniqueData([...sortData]);

            setGridDetailData(detailsData);
          } else {
            toast.error("No Data Found");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  /********************Image Upload***********************/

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
                  <label className="control-label required">
                    AWB/Invoice No:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={invoiceOption}
                        onChange={(e) => {
                          setSelectedInvoiceNo({
                            label: e.label,
                            value: e.value,
                          });
                          loadStrSmpBookingInvoiceDetails(e.value);
                        }}
                        value={{
                          value: selectedInvoiceNo.value,
                          label: selectedInvoiceNo.label,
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
                          handleChangeBuyer(e.value, selectedYear.label);
                          loadBrand(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });

                          // setR3ColorCodeOption([]);
                          // setSelectedR3ColorCode({ label: "", value: 0 });

                          // setSelectedColor({ label: "", value: 0 });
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
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-3 pb-0">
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
                          setSelectedBrand({ label: e.label, value: e.value });
                        }}
                        value={{
                          value: selectedBrand.value,
                          label: selectedBrand.label,
                        }}
                      />
                    )}
                    name="brandid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div> */}

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Year:</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={yearOption}
                          onChange={(e) => {
                            //reloadList();
                            handleChangeBuyer(selectedBuyer.value, e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedStyle([]);

                            // setR3ColorCodeOption([]);
                            // setSelectedR3ColorCode({ label: "", value: 0 });

                            // setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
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

                            handleChangeSeason(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              e.value,
                              selectedSample.value
                            );
                            setSelectedStyle([]);
                            // setGridDetailData([]);
                            // setUniqueData([]);
                            // setSizeData([]);
                            // setR3ColorCodeOption([]);
                            // setSelectedR3ColorCode({ label: "", value: 0 });

                            // setSelectedColor({ label: "", value: 0 });
                          }}
                          value={{
                            value: selectedSeason.value,
                            label: selectedSeason.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
          <div className="form-row pt-1">
            
            {/* <div className="form-group col-md-3"> 
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Style :
                  </label>

                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="styleid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                            loadR3ColorCode(
                              selectedBuyer.value,
                              selectedSeason.value,
                              e.value,
                              "0"
                            );
                            setSelectedR3ColorCode({ label: "", value: 0 });
                            setR3ColorCodeOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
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
            </div> */}

            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Model/Color Code:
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
                          options={r3ColorCodeOption}
                          onChange={(e) => {
                            loadGmtColor(
                              selectedBuyer.value,
                              selectedBrand.value ? selectedBrand.value : "0",
                              selectedYear.value,
                              selectedSeason.value,
                              selectedStyle.value,
                              e.label
                            );
                            setSelectedColor({ label: "", value: 0 });
                            setColorOption([]);
                            setSelectedR3ColorCode({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedR3ColorCode.value,
                            label: selectedR3ColorCode.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}
{/* 
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Color Name:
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
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
                          }}
                        />
                      )}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div> */}
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Consignment No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    type="text"
                    style={inputStyle}
                    name="consignmentNo"
                    value={consignmentNo}
                    defaultValue={consignmentNo}
                    onChange={(e) => {
                      setConsignmentNo(e.target.value);
                    }}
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
                      />
                    )}
                    name="supplierid"
                    control={control}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-6">
              <div className="pull-left">
                <button
                  className="btn btn-primary"
                  style={{ borderRadius: "4px" }}
                  onClick={(e) => {
                    loadDetailsData();
                  }}
                >
                  <i className="fa fa-search"> </i> Find
                </button>
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>
        </div>

        {uniqueData.length > 0
          ? uniqueData.map((element, idx, arr) => {
              return (
                <div
                  className="form-group col-md-12"
                  style={{ borderTop: "5px solid black", paddingTop: "10px" }}
                >
                  <h2>{element.itemname}</h2>
                  <div>
                    <Grid container spacing={1}>
                      <Grid item xs={12}>
                        <MaterialTable
                          icons={tableIcons}
                          columns={addToListColumns}
                          data={gridDetailData.filter(
                            (c) => c.itemname == element.itemname
                          )}
                          options={{
                            filtering: false,
                            selection: false,
                            search: false,
                            toolbar: false,
                            paging: false,

                            headerStyle: {
                              position: "sticky",
                              padding: "0px",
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
                              height: 15,
                              textAlign: "center",
                              fontWeight: "boalder",
                              padding: "1px",
                            },
                            rowStyle: {
                              height: 15,
                              padding: "1px",
                            },

                            // width: "600px",
                            // maxBodyHeight: "600px",
                            overflowY: "inherit",
                            overflowX: "inherit",
                            actionsColumnIndex: -1,
                            addRowPosition: "first",
                          }}
                        />
                      </Grid>
                    </Grid>
                  </div>
                </div>
              );
            })
          : ""}

        <div className="form-group col-md-12">
          <div className="pull-right">
            {gridDetailData.length > 0 && (
              <button
                type="button"
                onClick={postSaveFn}
                className="btn btn-success pull-right"
                style={{
                  height: "30px",
                  paddingTop: "5px",
                  width: "115px",
                  borderRadius: "6px",
                  fontWeight: "bolder",
                  fontSize: "12px",
                }}
                data-toggle="tooltip"
                data-placement="Back"
                title="Close"
              >
                {" "}
                <i className="fa fa-save"> </i> Submit{" "}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default SampleGRNCreate;
