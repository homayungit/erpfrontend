import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
// import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";
require("../../views/Store/GrnIssue/issue.css");

function Commonitemrcv() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [receivedDates, setReceivedDates] = useState("");
  const [buyDates, setBuyDates] = useState("");
  const [receivedFromDates, setReceivedFromDates] = useState("");
  const [receivedToDates, setReceivedToDates] = useState("");
  const [inventoryEntryDates, setInventoryEntryDates] = useState("");

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [supplierNameOption, setSupplierNameOption] = useState();
  const [selectedSupplierName, setSelectedSupplierName] = useState({
    label: "",
    value: 0,
  });

  const [invoiceOption, setInvoiceOption] = useState();
  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });

  const [consignmentOption, setConsignmentOption] = useState();
  const [selectedConsignment, setSelectedConsignment] = useState({
    label: "",
    value: 0,
  });
  const [itemPdmCodeOption, setItemPdmCodeOption] = useState();
  const [selectedItemPdmCode, setSelectedItemPdmCode] = useState({
    label: "",
    value: 0,
  });

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [orderTypeOption, setOrderTypeOption] = useState([]);
  const [selectedOrderType, setSelectedOrderType] = useState({
    label: "",
    value: 0,
  });

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    // loadSupplierNameOptions(0, 0, 0);
    // loadInvoiceOptions(0, 0, 0, 0);
    // loadConsignmentOptions(0, 0, 0, 0);
    // loadItemPdmCodeOptions(0, 0, 0, 0);
  }, []);

  const loadOrderType = (buyer, season) => {
    // setSelectedSeason({ label: "", value: 0 });
    setSelectedOrderType({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);

    instance
      .post(`RequirementSheet/Get_ordertype_for_requirement/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setOrderTypeOption(res.data.res));
  };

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

  const loadStoreTypeOptions = (Id) => {
    setSelectedItemGroup({ label: "", value: 0 });
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(Id)}`)
      .then((res) => setItemGroupData(res.data.res));
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);
    setSelectedSupplierName({ label: "", value: 0 });
    setSupplierNameOption([]);
    setInvoiceOption([]);
    setSelectedInvoice({ label: "", value: 0 });
    setSelectedConsignment({ label: "", value: 0 });
    setConsignmentOption([]);
    setItemPdmCodeOption([]);
    setSelectedItemPdmCode({ label: "", value: 0 });
    setReceivedDates("");
    setBuyDates("");

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (byr, season) => {
    debugger;
    // setBulkStyle("0");
    setSelectedStyle([]);
    setStyleOption([]);

    var buyerid = byr;
    var seasonid = season ? season : 0;
    instance
      .post(`RequirementSheet/get_commonitem_style/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(`Common/GetDropDownOrderGroup/${
        encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => console.log("Changed Style"));
  };

  const loadSupplierNameOptions = (byr, brand, styl) => {
    setSelectedSupplierName({ label: "", value: 0 });

    var buyerid = byr;
    var brand = brand;
    var style = styl;
    var itemgroup = itemgroup;

    instance
      .post(
        `RequirementSheet/get_commonitem_supplier/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(brand)}/${
              encodeURIComponent(style)}`
      )
      .then((res) => setSupplierNameOption(res.data.res));
    // setSelectedSupplierName({ label: "", value: 0 });
  };

  const loadInvoiceOptions = (byr, brand, styl, suplr) => {
    setSelectedInvoice({ label: "", value: 0 });
    var buyerid = byr;
    var brand = brand;
    var style = styl;
    var supplierid = suplr;

    instance
      .post(
        `RequirementSheet/get_commonitem_invoice/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(brand)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(supplierid)}`
      )
      .then((res) => setInvoiceOption(res.data.res));
    // setSelectedBuyer({ label: "", value: 0 });
  };

  const loadItemPdmCodeOptions = (byr, brand, styl, suplr, invoice, pdm) => {
    setSelectedItemPdmCode({ label: "", value: 0 });
    var buyerid = byr;
    var brand = brand;
    var style = styl;
    var supplierid = suplr;

    instance
      .post(
        `RequirementSheet/commonitem_list/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(brand)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(supplierid)}/${
                  encodeURIComponent(invoice)}/${
                    encodeURIComponent(pdm)}`
      )
      .then((res) => setItemPdmCodeOption(res.data.res));
  };

  const resetForm = (e) => {
    setReceivedDates("");
    setBuyDates("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setInvoiceOption([]);
    setSelectedInvoice({ label: "", value: 0 });
    setItemPdmCodeOption([]);
    setSelectedItemPdmCode({ label: "", value: 0 });
    setSupplierNameOption([]);
    setSelectedSupplierName({ label: "", value: 0 });
    setConsignmentOption([]);
    setSelectedConsignment({ label: "", value: 0 });

    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");
  };

  const handleViews = () => {
    debugger;
    if (selectedBuyer.value > 0) {
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var brandid = selectedBrand.value ? selectedBrand.value : 0;
      var orderType = selectedOrderType.label ? selectedOrderType.label : "";
      var styleid = selectedStyle.label ? selectedStyle.label : 0;
      var supplierid = selectedSupplierName.value
        ? selectedSupplierName.value
        : 0;
      var invoice = selectedInvoice.label ? selectedInvoice.label : "";
      var consignment = selectedConsignment.label
        ? selectedConsignment.label
        : "";
      var receivedate = receivedDates ? receivedDates : "";
      var itempdmcode = selectedItemPdmCode.value
        ? selectedItemPdmCode.value
        : "";

      var Token = localStorage.getItem("token");

      var src =
        ReportBaseURL + "StoreRoom/CommonItemReceived/CommonItemReceived.aspx?";

      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&brandid=" +
        brandid +
        "&orderType=" +
        orderType +
        "&styleid=" +
        styleid +
        "&supplierid=" +
        supplierid +
        "&invoice=" +
        invoice +
        "&receivedate=" +
        receivedate +
        "&itempdmcode=" +
        itempdmcode;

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
                            loadBrand(e.value);
                            loadOrderType(e.value, "0");
                            handleChangeBuyer(e.value);
                            loadStyle(e.value, 0);
                            loadStoreTypeOptions("0");

                            loadInvoiceOptions(e.value, 0, 0, 0);
                            loadSupplierNameOptions(e.value, 0, 0, 0);
                            loadItemPdmCodeOptions(e.value, 0, 0, 0, 0, 0);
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
                            loadStyle(selectedBuyer.value, e.value);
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
                    <label className="col-md-4  control-label">
                      Order Type:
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
                            options={orderTypeOption}
                            onChange={(e) => {
                              setSelectedOrderType({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedStyle([]);
                            }}
                            value={{
                              value: selectedOrderType.value,
                              label: selectedOrderType.label,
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
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="Style"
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
                              loadStoreTypeOptions(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              loadInvoiceOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedBrand.value ? selectedBrand.value : 0,
                                e.label,
                                0
                              );

                              loadItemPdmCodeOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedBrand.value ? selectedBrand.value : 0,
                                e.label,
                                0,
                                0,
                                0
                              );
                              loadSupplierNameOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedBrand.value ? selectedBrand.value : 0,
                                e.label,
                                0
                              );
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
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label ">Supplier:</label>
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
                            loadInvoiceOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedBrand.value ? selectedBrand.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );

                            loadItemPdmCodeOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedBrand.value ? selectedBrand.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value,
                              0,
                              0
                            );
                          }}
                          value={{
                            value: selectedSupplierName.value,
                            label: selectedSupplierName.label,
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
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Invoice:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={invoiceOption ? invoiceOption : []}
                          onChange={(e) => {
                            setSelectedInvoice({
                              label: e.label,
                              value: e.value,
                            });

                            loadItemPdmCodeOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedBrand.value ? selectedBrand.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              selectedSupplierName.value
                                ? selectedSupplierName.value
                                : 0,
                              e.label,
                              0
                            );
                          }}
                          value={{
                            value: selectedInvoice.value,
                            label: selectedInvoice.label,
                          }}
                        />
                      )}
                      name="invoice"
                      control={control}
                      ref={register({ required: true })}
                    />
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
                      name="fromDates"
                      id="fromDates"
                      value={receivedDates}
                      onChange={(e) => {
                        setReceivedDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label ">Item/PDM Code :</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemPdmCodeOption ? itemPdmCodeOption : []}
                          onChange={(e) => {
                            setSelectedItemPdmCode({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedItemPdmCode.value,
                            label: selectedItemPdmCode.label,
                          }}
                        />
                      )}
                      name="consignment"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row pt-2">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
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
    </>
  );
}

export default Commonitemrcv;
