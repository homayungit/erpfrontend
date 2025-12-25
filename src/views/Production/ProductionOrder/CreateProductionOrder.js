import React, { useContext, useState, useEffect } from "react";
import { Fragment } from "react";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import "../ProductionOrder/ProductionOrder.css";
import { Controller, useForm } from "react-hook-form";
import BuyerDropDown from "src/reusable/DropDown/BuyerDropDown";
import DatePicker from "src/reusable/DatePicker";
import instance from "src/axios/axiosHeader";
import { Paper } from "@material-ui/core";
import "./ProductionOrder.css";
import BenificiaryCompanyDropDown from "src/reusable/DropDown/BenificiaryCompanyDropDown";
import SeasonDropDown from "src/reusable/DropDown/SeasonDropDown";
import ColorDropDown from "src/reusable/DropDown/ColorDropDown";
import CurrencyDropDown from "src/reusable/DropDown/CurrencyDropDown";
import PaymentMethodDropDown from "src/reusable/DropDown/PaymentMethodDropDown";
import ShipmentModeDropDown from "src/reusable/DropDown/ShipmentModeDropDown";
import LoadingPortDropDown from "src/reusable/DropDown/LoadingPortDropDown";
import DeliveryPortDropDown from "src/reusable/DropDown/DeliveryPortDropDown";
import CompanyDropDown from "src/reusable/DropDown/CompanyDropDown";
import OrderTypeDropDown from "src/reusable/DropDown/OrderTypeDropDown";
import MonthDropDown from "src/reusable/DropDown/MonthDropDown";
import StyleDropDown from "src/reusable/DropDown/StyleDropDown";
import DestinationPortDropDown from "src/reusable/DropDown/DestinationPortDropDown";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import moment from "moment-timezone";
import { makeStyles } from "@material-ui/core/styles";
import Select from "react-select";
import { Label } from "@material-ui/icons";
import DeliveryPlaceDropDown from "src/reusable/DropDown/DeliveryPlaceDropDown";
import $ from "jquery";
import DestinationPlaceDropDown from "src/reusable/DropDown/DestinationPlaceDropDown";
import DestinationCountryDropDown from "src/reusable/DropDown/DestinationCountryDropDown";
import CapTypeGroupDropDown from "src/reusable/DropDown/CapTypeGroupDropDown";
import StoreDropDown from "src/reusable/DropDown/StoreDropDown";
import ShippingStatusDropDown from "src/reusable/DropDown/ShippingStatusDropDown";
import { ErrorMessage } from "@hookform/error-message";

function CreateProductionOrder(props) {
  if (props.data.length > 0) {
    setIsformShow(true);
  }

  const globalValue = useContext(GlobalValue);
  // const history = useHistory();
  const [selectedFile, setSelectedFile] = useState(false);
  // const [isFilePicked, setIsFilePicked] = useState(false);
  // const [UploadedData, setUploadedData] = useState({});
  // const [header, setheader] = useState([]);

  // const [data, setData] = React.useState();
  // const [originalData] = React.useState(data);

  const [initialData, setInitialData] = useState(undefined);
  const [currentSheet, setCurrentSheet] = useState({});
  const [selectedComponent, setselectedComponent] = useState();
  const [ExceletableData, setExceletableData] = useState([]);

  const [vasindicator, setVasindicator] = useState(false);
  const [inseam_dim, setInseam_dim] = useState(false);
  const [commonInput, setCommonInput] = useState(false);
  const [benificiaryname, setBenificiaryname] = useState(false);
  const [season, setSeason] = useState(false);
  const [style_deb_ccno, setStyle_deb_ccno] = useState(false);
  const [pono_orderno, setPono_orderno] = useState(false);
  const [itemname, setItemname] = useState(false);
  const [fgmodel_colorcode, setFgmodel_colorcode] = useState(false);
  const [buymonth, setBuymonth] = useState(false);

  const [currency, setCurrency] = useState(false);
  const [ordercreationdate, setOrdercreationdate] = useState(false);
  const [finalauditdate, setFinalauditdate] = useState(false);
  const [masterblister, setMasterblister] = useState(false);
  const [portofloadingname, setPortofloadingname] = useState(false);
  const [washstartdate, setWashstartdate] = useState(false);
  const [incoterms_shippingterms, setIncoterms_shippingterms] = useState(false);
  const [masterorderno, setMasterorderno] = useState(false);
  const [ordergroup, setOrdergroup] = useState(false);
  const [packing_cartonsize, setPacking_cartonsize] = useState(false);
  const [cartonquantity, setCartonquantity] = useState(false);
  const [pcddate, setPcddate] = useState(false);
  const [modeofpayment, setModeofpayment] = useState(false);
  const [ordertypename, setOrdertypename] = useState(false);
  const [setcode, setSetcode] = useState(false);
  const [washfinishdate, setWashfinishdate] = useState(false);
  const [orderreceiveddate_buydate, setOrderreceiveddate_buydate] =
    useState(false);
  const [blisterpackunit, setBlisterpackunit] = useState(false);
  const [poalias, setPoalias] = useState(false);
  const [protono, setProtono] = useState(false);
  const [storename, setStorename] = useState(false);

  //---------

  const [ehd_crd_shipmentdate, setEhd_crd_shipmentdate] = useState(false);
  const [pc_carton, setPc_carton] = useState(false);
  const [gmtdesignation_description, setGmtdesignation_description] =
    useState(false);
  const [uniteachpoly, setUniteachpoly] = useState(false);
  const [unitprice, setUnitprice] = useState(false);
  const [portofdestinationname, setPortofdestinationname] = useState(false);
  const [colorname, setColorname] = useState(false);
  const [shippingmood, setShippingmood] = useState(false);
  const [excessshipmentallowed_tolarence, setExcessshipmentallowed_tolarence] =
    useState(false);
  const [partialshipmentallowed, setPartialshipmentallowed] = useState(false);
  const [portofdelivery, setPortofdelivery] = useState(false);
  const [assignto, setAssignto] = useState(false);
  const [remarks, setRemarks] = useState(false);
  const [showSizeGrid, setShowSizeGrid] = useState(false);
  const [selectedBuyerID, setSelectedBuyerID] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [deliveryplace, setDeliveryplace] = useState();
  const [selectedStyleID, setSelectedStyleID] = useState();
  const [sizeBystyle, setSizeBystyle] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState();
  const [itemDatas, setItemdatas] = useState([]);
  const [itemNameValue, setItemNameValue] = useState();
  const [itemno_sizecode, setItemNoSizeCode] = useState(false);

  const [styleNameValue, setStyleNameValue] = useState();

  const [tableColumns, setTableColumns] = useState([]);
  const [tableRow, setTableRow] = useState([]);
  const [totalQuantity, setTotalQuantity] = useState(0);
  const [buyerOption, setBuyerOption] = useState();
  const [StyleData, setStyleData] = useState([]);

  const [destinationplace, setDestinationPlace] = useState(false);
  const [destinationcountry, setDestinationCountry] = useState(false);
  const [destinationcode, setDestinationCode] = useState(false);
  const [captypegroup, setCapTypeGroup] = useState(false);
  const [extractionpo, setExtractionPO] = useState(false);
  const [shippingstatus, setShippingStatus] = useState(false);
  const [transshipmentallowed, setTransshipmentallowed] = useState(false);
  const [contractualdeliverydate, setContractualdeliverydate] = useState(false);
  const [quantityperset, setQuantityperset] = useState(false);

  const useStyles = makeStyles({
    option: {
      fontSize: 15,
      "& > span": {
        marginRight: 10,
        fontSize: 18,
      },
    },
  });
  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const classes = useStyles();
  const handleChangeStyle = async (value) => {
    if (value != null) {
      setSelectedStyle(value);
    }
    var Id = value ? value.value : null;
    if (Id != null) {
      loadItemOptions(Id);
      setSelectedStyleID(Id);
      // console.log(Id)
      setShowSizeGrid(false);
      setSizeBystyle([]);
      await instance
        .post(`ProductionOrder/PpSizeByStyleId/${encodeURIComponent(Id)}`)
        .then((res) => {
          setShowSizeGrid(true);
          setSizeBystyle(res.data.res);
          console.log("Size", res.data.res);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };
  const ItemChange = (value) => {
    setItemNameValue(value);
  };
  const StyleChange = (value) => {
    setStyleNameValue(value);
  };
  const loadItemOptions = (id) => {
    return instance
      .post(`Common/GetDropDownItemByStyleId/${encodeURIComponent(id)}`)
      .then((res) => {
        // reset({ itemddl: "" });
        // setItemNameValue({ label: "", value: "" });
        setItemdatas(res.data.res);
      });
  };
  var column = [
    { title: "Id", field: "stylesizeid", hidden: true },
    { title: "sizeid", field: "buyerid", hidden: true },

    { title: "Size Group Name", field: "sizegroupname" },
    { title: "Size Name", field: "sizename" },

    {
      title: "Quantity",
      field: "quantity",
      render: (props) => {
        return (
          <input
            type="number"
            defaultValue={props.quantity}
            onChange={(e) => (props.quantity = e.target.value)}
            placeholder="Enter Quantity"
            style={{
              width: "100%",
              height: "30px",
              border: "1px solid #ced4da",
              borderRadius: "0.25rem",
              color: "#000",
            }}
          />
        );
      },
    },
  ];
  const loadStyleOptions = (id) => {
    if (id) {
      return instance
        .post(`Common/GetDropDownStylebyBuyerId/${id}`)
        .then((res) => {
          setStyleData(res.data.res);
        });
    }
  };
  const handleChangeBuyer = async (value) => {
    debugger;
    if (value != null) {
      setSelectedBuyer(value);
    }
    var Id = value ? value : null;
    if (Id != null) {
      setSelectedBuyerID(Id);
      loadStyleOptions(Id);
      resetState();
      setIsformShow(false);
      const result = await instance.post(
        `ProductionOrder/ExcelTableData/${encodeURIComponent(Id)}`
      );
      //console.log(result.data.res);
      if (result.data.res === null) {
        setIsformShow(false);
      } else {
        var tableData = JSON.parse(result.data.res);
        setIsformShow(true);

        var matTableHeader = [];

        tableData.forEach((element) => {
          matTableHeader.push({
            title: element.title,
            field: element.dataIndex,
          });
        });
        debugger;
        //console.log("header",matTableHeader);
        setTableColumns(matTableHeader);
        //console.log("DB", tableData);
        if (tableData != null) {
          // setShowSizeGrid(true);  off kora lagbe
          tableData.forEach((element) => {
            switch (element.dataIndex) {
              case "benificiaryname":
                setBenificiaryname(true);
                break;
              case "season":
                setSeason(true);
                break;
              case "style_deb_ccno":
                setStyle_deb_ccno(true);
                break;
              case "pono_orderno":
                setPono_orderno(true);
                break;
              // case "itemname":
              //   setItemname(true);
              //   break;
              case "itemno_sizecode":
                setItemNoSizeCode(true);
                break;
              case "fgmodel_colorcode":
                setFgmodel_colorcode(true);
                break;
              case "buymonth":
                setBuymonth(true);
                break;
              case "destinationplace":
                setDestinationPlace(true);
                break;
              case "destinationcountry":
                setDestinationCountry(true);
                break;
              case "destinationcode":
                setDestinationCode(true);
                break;
              case "shippingstatus":
                setShippingStatus(true);
                break;
              case "captypegroup":
                setCapTypeGroup(true);
                break;
              case "extractionpo":
                setExtractionPO(true);
                break;
              //--------------------------
              case "currency":
                setCurrency(true);
                break;
              case "ordercreationdate":
                setOrdercreationdate(true);
                break;

              case "finalauditdate":
                setFinalauditdate(true);
                break;
              case "masterblister":
                setMasterblister(true);
                break;
              case "portofloadingname":
                setPortofloadingname(true);
                break;
              case "washstartdate":
                setWashstartdate(true);
                break;
              case "incoterms_shippingterms":
                setIncoterms_shippingterms(true);
                break;
              case "masterorderno":
                setMasterorderno(true);
                break;
              case "contractualdeliverydate":
                setContractualdeliverydate(true);
                break;
              case "ordergroup":
                setOrdergroup(true);
                break;
              case "packing_cartonsize":
                setPacking_cartonsize(true);
                break;
              case "cartonquantity":
                setCartonquantity(true);
                break;
              case "pcddate":
                setPcddate(true);
                break;
              case "modeofpayment":
                setModeofpayment(true);
                break;
              case "ordertypename":
                setOrdertypename(true);
                break;
              case "transshipmentallowed":
                setTransshipmentallowed(true);
                break;
              case "setcode":
                setSetcode(true);
                break;
              case "quantityperset":
                setQuantityperset(true);
                break;
              case "washfinishdate":
                setWashfinishdate(true);
                break;
              case "orderreceiveddate_buydate":
                setOrderreceiveddate_buydate(true);
                break;
              case "blisterpackunit":
                setBlisterpackunit(true);
                break;
              case "poalias":
                setPoalias(true);
                break;
              case "protono":
                setProtono(true);
                break;
              case "storename":
                setStorename(true);
                break;
              case "ehd_crd_shipmentdate":
                setEhd_crd_shipmentdate(true);
                break;
              case "pc_carton":
                setPc_carton(true);
                break;
              case "gmtdesignation_description":
                setGmtdesignation_description(true);
                break;
              case "uniteachpoly":
                setUniteachpoly(true);
                break;
              case "unitprice":
                setUnitprice(true);
                break;
              case "portofdestinationname":
                setPortofdestinationname(true);
                break;
              case "colorname":
                setColorname(true);
                break;
              case "shippingmood":
                setShippingmood(true);
                break;
              case "excessshipmentallowed_tolarence":
                setExcessshipmentallowed_tolarence(true);
                break;
              case "partialshipmentallowed":
                setPartialshipmentallowed(true);
                break;
              case "portofdelivery":
                setPortofdelivery(true);
                break;
              case "assignto":
                setAssignto(true);
                break;
              case "vasindicator":
                setVasindicator(true);
                break;
              case "inseam_dim":
                setInseam_dim(true);
                break;
              case "remarks":
                setRemarks(true);
                break;
              case "deliveryplace":
                setDeliveryplace(true);
                break;
              case "gmttype":
                setItemname(true);
                break;

              default:
                break;
            }
          });
        }
        setExceletableData(tableData);
        setSelectedFile(true);
        //setselectedComponent(1);
      }
    }
  };
  const resetState = () => {
    setSelectedFile(false);
    setIsformShow(false);
    setCommonInput(false);
    setVasindicator(false);
    setInseam_dim(false);
    setCommonInput(false);
    setBenificiaryname(false);
    setSeason(false);
    setStyle_deb_ccno(false);
    setPono_orderno(false);
    setItemname(false);
    setItemNoSizeCode(false);
    setFgmodel_colorcode(false);
    setBuymonth(false);
    setDestinationPlace(false);
    setDestinationCountry(false);
    setDestinationCode(false);
    setCapTypeGroup(false);
    setExtractionPO(false);
    setShippingStatus(false);

    setCurrency(false);
    setOrdercreationdate(false);
    setFinalauditdate(false);
    setMasterblister(false);
    setPortofloadingname(false);
    setWashstartdate(false);
    setIncoterms_shippingterms(false);
    setMasterorderno(false);
    setContractualdeliverydate(false);
    setOrdergroup(false);
    setPacking_cartonsize(false);
    setCartonquantity(false);
    setPcddate(false);
    setModeofpayment(false);
    setOrdertypename(false);
    setTransshipmentallowed(false);
    setSetcode(false);
    setQuantityperset(false);
    setWashfinishdate(false);
    setOrderreceiveddate_buydate(false);
    setBlisterpackunit(false);
    setPoalias(false);
    setProtono(false);
    setStorename(false);
    setVasindicator(false);
    setInseam_dim(false);
    setEhd_crd_shipmentdate(false);
    setPc_carton(false);
    setGmtdesignation_description(false);
    setUniteachpoly(false);
    setUnitprice(false);
    setPortofdestinationname(false);
    setColorname(false);
    setShippingmood(false);
    setExcessshipmentallowed_tolarence(false);
    setPartialshipmentallowed(false);
    setPortofdelivery(false);
    setAssignto(false);
    setRemarks(false);
    setShowSizeGrid(false);
    setExceletableData([]);
    setDeliveryplace(false);
  };
  //console.log(selectedBuyerID)
  const [isformShow, setIsformShow] = useState(false);
  const { register, handleSubmit, control, errors, reset, setValue } = useForm(
    {}
  );
  const onSubmit = async (data) => {
    debugger;

    var Ischecked = false;

    sizeBystyle.forEach((element) => {
      if (element.tableData.checked == true) {
        Ischecked = true;
      }
    });

    if (Ischecked == false) {
      toast.error("Select at least one checkbox.");
      return;
    } else {
      var sizelist_orderqty = [];
      sizeBystyle.forEach((element) => {
        if (element.tableData.checked == true) {
          sizelist_orderqty.push(element);
        }
      });
      const QuantityTotal = sizelist_orderqty.reduce(
        (totalqty, sizelist_orderqty) =>
          totalqty + parseInt(sizelist_orderqty.quantity, 10),
        0
      );
      setTotalQuantity((prev) => prev + QuantityTotal);

      debugger;

      var buyerid = selectedBuyer.value;
      var buyername = selectedBuyer.label;
      var benificiaryname =
        data.benificiarycompany != null ? data.benificiarycompany.label : null;
      var color = data.color != null ? data.color.label : null;
      var assignto = data.company != null ? data.company.label : null;
      var currency = data.currency != null ? data.currency.label : null;
      var portofdelivery =
        data.deliveryport != null ? data.deliveryport.label : null;
      var portofdestinationname =
        data.destinationport != null ? data.destinationport.label : null;
      var gmttype = itemNameValue ? itemNameValue.label : null;
      var portofloadingname =
        data.loadingport != null ? data.loadingport.label : null;
      var buymonth = data.month != null ? data.month.label : null;
      var destinationplace =
        data.destinationplace != null ? data.destinationplace.label : null;
      var shippingstatus =
        data.shippingstatus != null ? data.shippingstatus.label : null;
      var destinationcountry =
        data.destinationcountry != null ? data.destinationcountry.label : null;
      var captypegroup =
        data.captypegroup != null ? data.captypegroup.label : null;
      var ordertypename = data.ordertype != null ? data.ordertype.label : null;
      var modeofpayment =
        data.paymentmethod != null ? data.paymentmethod.label : null;

      var season = data.season != null ? data.season.label : null;

      var shippingmood =
        data.shipmentmode != null ? data.shipmentmode.label : null;
      var deliveryplace =
        data.deliveryplace != null ? data.deliveryplace.label : null;

      var storename = data.store != null ? data.store.label : null;

      var style_deb_ccno = selectedStyle != null ? selectedStyle.label : null;

      //debugger;
      var errorArray = [];
      var counter = 0;

      let dataToAdd = [...tableRow];
      sizelist_orderqty.forEach((element) => {
        (async (element) => {
          if (element != null) {
            var fdata = {
              ...data,
              buyerid: buyerid,
              buyername: buyername,
              benificiaryname: benificiaryname,
              colorname: color,
              assignto: assignto,
              currency: currency,
              portofdelivery: portofdelivery,
              portofdestinationname: portofdestinationname,
              gmttype: gmttype,
              portofloadingname: portofloadingname,
              destinationplace: destinationplace,
              shippingstatus: shippingstatus,
              destinationcountry: destinationcountry,
              captypegroup: captypegroup,
              buymonth: buymonth,
              ordertypename: ordertypename,
              modeofpayment: modeofpayment,
              season: season,
              shippingmood: shippingmood,
              storename: storename,
              style_deb_ccno: style_deb_ccno,
              sizename: element.sizename,
              orderqty: element.quantity,
              deliveryplace: deliveryplace,
            };
            dataToAdd.push(fdata);
            //debugger;
            // await instance.post("ProductionOrder/CreateUpdatePOEntry", fdata)
            //   .then((res) => {
            //     res.data.res.forEach(element => {
            //       errorArray.push(element);
            //       //console.log(element)

            //     });
            //     counter = counter + 1;
            //     reset();
            //     toast.success(res.data.res);
            //   })
            //   .catch((error) => toast.error(error));
          }

          // if (sizelist_orderqty.length === counter) {
          //   var blob = new Blob(errorArray.map((v) => {
          //     return [v.errorlist] ? [v.errorlist] : 'Saved -' + [v.result] + '\n';
          //   }), { type: "text/plain" });
          //   var url = window.URL.createObjectURL(blob);
          //   var a = document.createElement("a");
          //   a.href = url;
          //   a.download = 'CheckList-' + moment(Date.now()).format('DD-MM-yyyy h:mm:ss') + '.txt';
          //   a.click();
          // }
        })(element);
      });
      setTableRow(dataToAdd);
      //console.log("Selected Row:",sizelist_orderqty);
    }
  };
  const FinalSubmit = async (e) => {
    e.preventDefault();
    var errorArray = [];
    var counter = 0;
    var sizelist = [];
    tableRow.forEach((element) => {
      (async (element) => {
        sizelist = element;
        if (element != null) {
          var fdata = {
            ...element,
            ...globalValue,
          };

          debugger;
          await instance
            .post("ProductionOrder/CreateUpdatePOEntry", fdata)
            .then((res) => {
              res.data.res.forEach((element) => {
                errorArray.push(element);
                console.log(element);
              });
              counter = counter + 1;
              reset();
              //toast.success(res.data.res);
            })
            .catch((error) => toast.error(error));
        }

        if (tableRow.length === counter) {
          debugger;
          var blob = new Blob(
            errorArray.map((v) => {
              return [v.errorlist] + "\n";
            }),
            { type: "text/plain" }
          );
          var url = window.URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download =
            "CheckList-" +
            moment(Date.now()).format("DD-MM-yyyy h:mm:ss") +
            ".txt";
          a.click();
        }
      })(element);
    });
  };

  function resetForm(e) {
    e.preventDefault();
    setItemdatas([]);
    setSizeBystyle([]);
    setShowSizeGrid(false);
    reset({
      benificiarycompany: "",
      style: "",
      season: "",
      ordertype: "",
      gmttype: "",
      color: "",
      deliveryplace: "",
      currency: "",
      paymentmethod: "",
      destinationport: "",
      shipmentmode: "",
      loadingport: "",
      deliveryport: "",
      company: "",
      month: "",
      shippingstatus: "",
    });
    setStyleNameValue({ label: "", value: "" });
    setItemNameValue({ label: "", value: "" });
    //setSelectedBuyer(selectedBuyer);
  }
  function resetPage(e) {
    e.preventDefault();
    resetState();
    setShowSizeGrid(false);
    setTableRow([]);
    setIsformShow(false);
    setExceletableData([]);
    // setSelectedBuyer({ value: "", label: "" });
    reset({ buyer: "" });
  }
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      <ToastLoad />
      <div className="row form-group">
        <div className="col-md-3">
          <div className="row form-group">
            <label className="col-md-5  control-label">Buyer :</label>
            <div className="col-md-7 ">
              {/* <BuyerDropDown
                control={control}
                errors={errors}
                required={false}
                onChange={(e) => handleChangeBuyer(e)}
              /> */}
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={buyerOption}
                    onChange={(e) => {
                      onChange(e.label);
                      handleChangeBuyer(e.value);
                      // reset({season=""});
                      setSelectedBuyer({
                        label: e.label,
                        value: e.value,
                      });
                    }}
                    value={{
                      //how to access label here?
                      value: value,
                      label: value,
                    }}
                    defaultValue={{
                      //how to access label here?
                      value: selectedBuyer.value,
                      label: selectedBuyer.label,
                    }}
                  />
                )}
                name="buyer"
                control={control}
              />
            </div>
          </div>
        </div>
      </div>
      <hr />

      {ExceletableData && isformShow === true ? (
        <Fragment>
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div className="row">
              <div className="col-md-9">
                <ul className="flex-container wrap form-inline">
                  {benificiaryname === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Beneficary Name :
                        </label>
                        <div className="col-md-7 ">
                          <BenificiaryCompanyDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {style_deb_ccno === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Style/DEB/CC No. :
                        </label>
                        <div className="col-md-7 ">
                          {/* <StyleDropDown id={selectedBuyerID} control={control} errors={errors} required={false}/> */}
                          {/* <StyleDropDown
                            control={control}
                            errors={errors}
                            required={false}
                            //defaultValue={selectedStyleValue}
                            onChange={(e) => {
                              handleChangeStyle(e);
                            }}
                            id={selectedBuyerID}
                          /> */}
                          <Controller
                            name="styleddl"
                            classes={{
                              option: classes.option,
                            }}
                            control={control}
                            // rules={{ required: true }}
                            render={(props) => (
                              <Select
                                style={inputStyle}
                                options={StyleData}
                                value={styleNameValue}
                                isClearable
                                //     onChange={(e) => {
                                //       StyleChange(e);
                                //       handleChangeStyle(e);
                                //     }}
                                //   />
                                // )}
                                onChange={(val) =>
                                  props.onChange(
                                    (val.value, val.label),
                                    StyleChange(val),
                                    handleChangeStyle(val)
                                  )
                                }
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />
                          <span style={{ color: "hotpink" }}>
                            <ErrorMessage errors={errors} name="styleddl" />
                          </span>
                        </div>
                      </div>
                    </li>
                  )}
                  {season === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Season :
                        </label>
                        <div className="col-md-7 ">
                          <SeasonDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {pono_orderno === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          PO NO./Order No.:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="pono_orderno"
                            placeholder="Enter PO NO./Order No. "
                            ref={register}
                            required
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {ordertypename === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Order Type Name :
                        </label>
                        <div className="col-md-7 ">
                          <OrderTypeDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {itemname === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          GMT.Type:
                        </label>
                        <div className="col-md-7 ">
                          <Controller
                            name="gmttype"
                            classes={{
                              option: classes.option,
                            }}
                            control={control}
                            render={(props) => (
                              <Select
                                style={inputStyle}
                                options={itemDatas ? itemDatas : []}
                                value={itemNameValue}
                                isClearable
                                onChange={(val) =>
                                  props.onChange(
                                    (val.value, val.label),
                                    ItemChange(val)
                                  )
                                }
                                // onChange={(e) => ItemChange(e)}
                              />
                            )}
                            rules={{ required: "Please Select" }}
                          />

                          <span style={{ color: "hotpink" }}>
                            <ErrorMessage errors={errors} name="gmttype" />
                          </span>
                        </div>
                      </div>
                    </li>
                  )}
                  {itemno_sizecode === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Item No / Size Code:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="itemno_sizecode"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {fgmodel_colorcode === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          FG Model / Color Code :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="fgmodel_colorcode"
                            placeholder="Enter FG Model / Color Code"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {colorname === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Color Name:
                        </label>
                        <div className="col-md-7 ">
                          <ColorDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {orderreceiveddate_buydate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Order Received Date /Buy Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="orderreceiveddate_buydate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {ordercreationdate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Order Creation Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="ordercreationdate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {ehd_crd_shipmentdate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          EHD/CRD/Shipment Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="ehd_crd_shipmentdate"
                            ref={register}
                            required
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {pcddate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          PCD Date:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="pcddate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {washstartdate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Wash Start Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="washstartdate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {washfinishdate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Wash Finish Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="washfinishdate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {finalauditdate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Final Audit Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="finalauditdate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {pc_carton === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          PC/ Carton :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="pc_carton"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {deliveryplace === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Delivery Place:
                        </label>
                        <div className="col-md-7 ">
                          <DeliveryPlaceDropDown
                            control={control}
                            errors={errors}
                            required={true}
                            //reset={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {gmtdesignation_description === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          GMT Designation/Description :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="gmtdesignation_description"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {uniteachpoly === true && (
                    <li
                      className="flex-item"
                      style={{
                        display: uniteachpoly === true ? "block" : "none",
                      }}
                    >
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Unit Each Poly :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="uniteachpoly"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {blisterpackunit === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Blister Pack Unit:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="blisterpackunit"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {masterblister === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Master Blister:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="masterblister"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {packing_cartonsize === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Packing/Carton Size :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="packing_cartonsize"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {currency === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Currency:
                        </label>
                        <div className="col-md-7 ">
                          <CurrencyDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {unitprice === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Unit price:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="unitprice"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {incoterms_shippingterms === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Incoterms/Shipping Terms :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="incoterms_shippingterms"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {modeofpayment === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Mode of Payment :
                        </label>
                        <div className="col-md-7 ">
                          <PaymentMethodDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {portofdestinationname === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Port Of Destination:
                        </label>
                        <div className="col-md-7 ">
                          <DestinationPortDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {shippingmood === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Shipping Mood:
                        </label>
                        <div className="col-md-7 ">
                          <ShipmentModeDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {portofloadingname === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Port Of Loading :
                        </label>
                        <div className="col-md-7 ">
                          <LoadingPortDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {cartonquantity === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Carton Quantity :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="cartonquantity"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {portofdelivery === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Port of Delivery:
                        </label>
                        <div className="col-md-7 ">
                          <DeliveryPortDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {assignto === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Assign To:
                        </label>
                        <div className="col-md-7 ">
                          <CompanyDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {destinationplace === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Destination Place :
                        </label>
                        <div className="col-md-7 ">
                          <DestinationPlaceDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {shippingstatus === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Shipping Status :
                        </label>
                        <div className="col-md-7 ">
                          <ShippingStatusDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {destinationcountry === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Destination Country :
                        </label>
                        <div className="col-md-7 ">
                          <DestinationCountryDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {destinationcode === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Destination Code:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="destinationcode"
                            ref={register}
                            required
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {setcode === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Set Code:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="setcode"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {extractionpo === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Extraction PO:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="extractionpo"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {masterorderno === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Master Order NO:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="masterorderno"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {ordergroup === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Order Group:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="ordergroup"
                            ref={register}
                            required
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {protono === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Proto No:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="protono"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {transshipmentallowed === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Trans. Shipment Allowed:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="transshipmentallowed"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {captypegroup === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          CapType Group:
                        </label>
                        <div className="col-md-7 ">
                          <CapTypeGroupDropDown
                            control={control}
                            errors={errors}
                            required={true}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {storename === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Store Name:
                        </label>
                        <div className="col-md-7 ">
                          <StoreDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {contractualdeliverydate === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Contractual Delivery Date :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="date"
                            style={inputStyle}
                            name="contractualdeliverydate"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {quantityperset === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label required">
                          Quantity Per Set :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="number"
                            style={inputStyle}
                            name="quantityperset"
                            ref={register}
                            required
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {buymonth === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Buy Month :
                        </label>
                        <div className="col-md-7 ">
                          <MonthDropDown
                            control={control}
                            errors={errors}
                            required={false}
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {excessshipmentallowed_tolarence === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Excess Shipment Allowed / Tolarence:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="excessshipmentallowed_tolarence"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {partialshipmentallowed === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Partial Shipment Allowed:
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="partialshipmentallowed"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {vasindicator === true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          VAS Indicator :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="vasindicator"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}

                  {inseam_dim == true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Inseam / Dim :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="inseam_dim"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                  {remarks == true && (
                    <li className="flex-item" style={{ marginTop: "5px" }}>
                      <div className="row form-group">
                        <label className="col-md-5  control-label ">
                          Remarks :
                        </label>
                        <div className="col-md-7 ">
                          <input
                            type="text"
                            style={inputStyle}
                            name="remarks"
                            ref={register}
                          />
                        </div>
                      </div>
                    </li>
                  )}
                </ul>
              </div>
              <div className="col-md-3">
                {showSizeGrid == true ? (
                  <Paper style={{ padding: "0.5em", backgroundColor: "gray" }}>
                    <MaterialTable
                      columns={column}
                      data={sizeBystyle}
                      icons={tableIcons}
                      title="Order by Size"
                      options={{
                        showTitle: false,
                        toolbar: false,
                        search: false,
                        paging: false,
                        headerStyle: {
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          fontSize: "10px",
                          height: "20px",
                        },
                        cellStyle: {
                          backgroundColor: "#039be5",
                          color: "#fff",
                          height: "20px",
                          padding: "1px",
                        },
                        rowStyle: {
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        },
                        maxBodyHeight: "500px",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                        selection: true,
                      }}
                    />
                  </Paper>
                ) : (
                  <div
                    style={{
                      top: "50%",
                      left: "40%",
                      width: "auto",
                      height: "50px",
                      color: "white",
                      position: "absolute",
                      textAlign: "center",
                      margin: "auto",
                    }}
                  >
                    <h1 style={{ margin: "auto", fontSize: "15px" }}>
                      Size List will be show here
                    </h1>
                  </div>
                )}
              </div>
            </div>

            <div className="row">
              <div className="col-md-7"></div>
              <div className="col-md-5 ">
                <div className="row form-group">
                  <ul className="list-inline m-0 pull-right">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        id="submit"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Add to list"
                      >
                        <i className="fa fa-floppy-o"></i> Add to list
                      </button>
                    </li>
                    <li className="list-inline-item">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn btn-warning"
                        data-toggle="tooltip"
                        data-placement="Reset"
                        title="Clear"
                      >
                        <i className="fa fa-repeat"> </i> Clear
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </form>
          <div className="row form-group">
            {tableRow && (
              <MaterialTable
                columns={tableColumns}
                data={tableRow}
                icons={tableIcons}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    fontSize: "18px",
                    overflow: "hidden",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "15px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  overflowY: "inherit",
                }}
              />
            )}
          </div>
          {totalQuantity > 0 && <label>Total Quantity: {totalQuantity}</label>}
          <div className="row form-group">
            <div className="col-md-8"></div>
            <div className="col-md-4 ">
              <div className="row form-group">
                <ul className="list-inline m-0 pull-right">
                  <li className="list-inline-item">
                    <button
                      type="submit"
                      onClick={FinalSubmit}
                      className="btn btn-success"
                      data-toggle="tooltip"
                      data-placement="Save"
                      title="Save"
                    >
                      <i className="fa fa-floppy-o"> </i>Save
                    </button>
                  </li>
                  <li className="list-inline-item">
                    <button
                      type="button"
                      onClick={resetPage}
                      className="btn btn-danger"
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i>Reset
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Fragment>
      ) : (
        <div
          style={{
            top: "50%",
            left: "40%",
            width: "auto",
            height: "50px",
            color: "white",
            position: "absolute",
            textAlign: "center",
            margin: "auto",
          }}
        >
          <h1 style={{ margin: "auto" }}>Please Create Template First</h1>
        </div>
      )}
    </Fragment>
  );
}

export default React.memo(CreateProductionOrder);
