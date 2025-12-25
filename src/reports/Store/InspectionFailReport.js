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
import ReportBaseURL from "src/axios/ReportUrl";

function InspectionFailReport() {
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
  useEffect(() => {
    initialLoadOptions();
    get_Str_Stores();
    GetByID(Id);
    loadStoreTypeOptions(Id);
    getDate();
    loadBuyerOptions();
    loadCurrencyOptions();
  }, [Id]);

  const loadBrand = (buyerId) => {
    setSelectedStyle([]);
    setStyleOption(null);
    setSelectedBrand({ label: "", value: 0 });
    setBrandOption([]);
    instance
      .post(`Common/Get_Brand_By_Buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const loadOrderType = (buyer, season) => {
    instance
      .post(`RequirementSheet/Get_ordertype_for_requirement/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setOrderTypeOption(res.data.res));
    // loadColor(buyer);
    setData([]);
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
                encodeURIComponent(item)}`
      )
      .then((res) => setItemOption(res.data.res));

    setData([]);
  };

  // const handleChangeSeason = (season) => {
  //   // setBulkStyle("0");
  //   // setStyleOption([]);
  //   setSelectedStyle({ value: 0, label: "" });
  //   setSelectedItem({ value: 0, label: "" });

  //   var buyer = selectedBuyer.value;
  //   var season = season;
  //   instance
  //     .post(`Common/get_grn_style_by_buyer_season/${buyer}/${season}`)
  //     .then((res) => {
  //       setStyleOption(res.data.res);
  //     });
  //   setData([]);
  // };

  const handleChangeSeason = (season, orderType, brand) => {
    setSelectedStyle({ value: 0, label: "" });
    setSelectedItem({ value: 0, label: "" });

    var buyer = selectedBuyer.value;
    var season = season;

    if (buyer == 1) {
      if (orderType != "0") {
        instance
          .post(
            `RequirementSheet/Get_style_for_requirement/${
              encodeURIComponent(buyer)}/${
                encodeURIComponent(season)}/${
                  encodeURIComponent(orderType)}/${
                    encodeURIComponent(brand)}`
          )
          .then((res) => {
            setStyleOption(res.data.res);
          });
        setData([]);
      }
    } else {
      instance
        .post(
          `RequirementSheet/Get_style_for_requirement/${
            encodeURIComponent(buyer)}/${
              encodeURIComponent(season)}/${
                encodeURIComponent(orderType)}/${
                  encodeURIComponent(brand)}`
        )
        .then((res) => {
          setStyleOption(res.data.res);
        });
      setData([]);
    }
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
      // initialData.invoiceNumber.trim() != "" &&
      selectedInvoice.label &&
      initialData.consignmentNumber.trim() != "" &&
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedItemGroup.value
    ) {
      instance
        .post(
          `Grn/get_strRequisition_details_for_grn/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(selectedSeason.value)}/${
                selectedStyle.label == "" ? 
          encodeURIComponent("0") : 
          encodeURIComponent(selectedStyle.label)}/${
            selectedItem.label == "" ?
            encodeURIComponent( "0") : 
            encodeURIComponent(selectedItem.label)}/${
            encodeURIComponent(selectedItemGroup.value)}/${
            // initialData.invoiceNumber
           encodeURIComponent(selectedInvoice.label.trim())}/${
            encodeURIComponent(bulkBuyDateLabel)}/${
            selectedOperation.label == "" ? 
            encodeURIComponent("0") : 
            encodeURIComponent(selectedOperation.label)}/${
              selectedBrand.value == "" ? 
          encodeURIComponent("0") : 
          encodeURIComponent(selectedBrand.value)}/${
            selectedOrderType.label == "" ? 
            encodeURIComponent("0") : 
            encodeURIComponent(selectedOrderType.label)
          }`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result != null) {
            setTIsShow(true);
            setData(result);
            setData2(result);
            // get_Str_Stores();
            get_Str_Rack();
          } else {
            toast.warning("No Data Found");
            setTIsShow(true);
          }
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

  const GetByID = async (Id) => {
    debugger;
    return instance
      .post(`Grn/get_strRequisition_by_masterid/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        seteditdata(result[0]);
        console.log(editdata);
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
  // const onInputChange = (e) => {
  //   seteditdata({ ...editdata, [e.target.name]: e.target.value });
  // };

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

  const handleChangeStyleForOperation = (value) => {
    debugger;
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

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  const handleViews = () => {
    debugger;
    if (selectedBuyer.value > 0) {
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var brandid = selectedBrand.value ? selectedBrand.value : 0;
      var orderType = selectedOrderType.label ? selectedOrderType.label : "";
      var styleid = selectedStyle.label ? selectedStyle.label : 0;
      var season = 0;
      var buydate = selectedInvoice.label ? selectedInvoice.label : "";

      var Token = localStorage.getItem("token");

      var src =
        ReportBaseURL +
        "StoreRoom/InspectionFailReport/InspectionFailReport.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&season=" +
        season +
        "&orderType=" +
        orderType +
        "&styleid=" +
        styleid +
        "&buydate=" +
        buydate;

      /*var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';*/
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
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
                            loadBrand(e.value);
                            handleChangeBuyer(e.value);
                            setSelectedInvoice({ label: "", value: "" });
                            loadGRNInvoiceOptions("0", e.value, "0");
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

              <div className="form-group col-md-3 pb-0">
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
                            // handleChangeBuyer(e.value);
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
                              loadOrderType(selectedBuyer.value, e.value);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              // handleChangeSeason(e.value);
                              handleChangeSeason(
                                e.value,
                                "0",
                                selectedBrand.value
                              );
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    {selectedBuyer.value == 1 ? (
                      <label className="col-md-4  control-label required">
                        Order Type:
                      </label>
                    ) : (
                      <label className="col-md-4  control-label">
                        Order Type:
                      </label>
                    )}
                    {/* <label className="col-md-4  control-label">
                    Order Type:
                  </label> */}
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
                            options={orderTypeOption}
                            onChange={(e) => {
                              setSelectedOrderType({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(
                                selectedSeason.value,
                                e.label,
                                selectedBrand.value
                              );
                            }}
                            value={{
                              value: selectedOrderType.value,
                              label: selectedOrderType.label,
                            }}
                            isDisabled={data.length > 0 && true}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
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
                            // isDisabled={data.length>0 && true}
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
                                setData([]);
                              } else {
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
              <div className="form-group col-md-6">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger"
                    // onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default InspectionFailReport;
