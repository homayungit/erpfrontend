import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";
require("../../views/Store/GrnIssue/issue.css");

function GrnReportPOWise() {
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

  const [itemColorData, setItemColorData] = useState([]);
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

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
    loadSupplierNameOptions(0, 0, 0);
    // loadInvoiceOptions(0, 0, 0, 0);
    // loadConsignmentOptions(0, 0, 0, 0);
    // loadItemPdmCodeOptions(0, 0, 0, 0);
  }, []);

  const loadColor = (buyer) => {
    instance
      .post(`Common/get_itemcolor/${encodeURIComponent(buyer)}`)
      .then((res) => setItemColorData(res.data.res));

    setSelectedItemColor({ label: "", value: 0 });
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
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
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
      .post(
        `Grn/GetDropDownGrnStyleByBuyerSeason/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/GetDropDownOrderGroup/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => console.log("Changed Style"));
  };

  const loadPo = (buyerId, seasonId, styleId) => {
    instance
      .post(`Grn/get_requirement_po/${buyerId}/${seasonId}/${styleId}`)
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadSupplierNameOptions = (byr, sgn, styl, itemgroup) => {
    setSelectedSupplierName({ label: "", value: 0 });

    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var itemgroup = itemgroup;

    instance
      .post(
        `Common/get_supplier_by_buyer_season_style_itemgroup/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(itemgroup)}`
      )
      .then((res) => setSupplierNameOption(res.data.res));
    // setSelectedSupplierName({ label: "", value: 0 });
  };

  const loadInvoiceOptions = (byr, sgn, styl, suplr) => {
    setSelectedInvoice({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var supplierid = suplr;

    instance
      .post(
        `Grn/GetDropDownGrnInvoice/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(supplierid)}`
      )
      .then((res) => setInvoiceOption(res.data.res));
    // setSelectedBuyer({ label: "", value: 0 });
  };

  const loadConsignmentOptions = (byr, sgn, styl, suplr, invoice) => {
    setSelectedConsignment({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var supplierid = suplr;
    var invoice = invoice;

    instance
      .post(
        `Grn/GetDropDownGrnConsignment/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(supplierid)}/${encodeURIComponent(invoice)}`
      )
      .then((res) => setConsignmentOption(res.data.res));
  };
  const loadItemPdmCodeOptions = (byr, sgn, styl, suplr) => {
    setSelectedItemPdmCode({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var supplierid = suplr;

    instance
      .post(
        `Grn/GetDropDownGrnItemPdmCode/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(supplierid)}`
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
    setSelectedPo({ label: "", value: "" });
  };

  const handleViews = () => {
    debugger;

    var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonid = selectedSeason.value ? selectedSeason.value : 0;
    var styleid = selectedStyle.label ? selectedStyle.label : 0;
    var po = selectedPo.label ? selectedPo.label : 0;

    if (buyerid && seasonid && styleid && po) {
      var supplierid = selectedSupplierName.value
        ? selectedSupplierName.value
        : 0;
      var invoice = selectedInvoice.label ? selectedInvoice.label : "";
      var consignment = selectedConsignment.label
        ? selectedConsignment.label
        : "";
      var receivedate = receivedDates ? receivedDates : "";
      var buydate = buyDates ? buyDates : "";
      var itempdmcode = selectedItemPdmCode.label
        ? selectedItemPdmCode.label
        : "";
      var itemgroupId = selectedItemGroup.value ? selectedItemGroup.value : "0";
      var itemcolor = selectedItemColor.label ? selectedItemColor.label : "0";

      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "StoreRoom/GrnReportPOWise/GrnReportPOWise.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        encodeURIComponent(buyerid) +
        "&seasonid=" +
        encodeURIComponent(seasonid) +
        "&styleid=" +
        encodeURIComponent(styleid) +
        "&po=" +
        encodeURIComponent(po) +
        "&supplierid=" +
        encodeURIComponent(supplierid) +
        "&invoice=" +
        encodeURIComponent(invoice) +
        "&consignment=" +
        encodeURIComponent(consignment) +
        "&receivedate=" +
        encodeURIComponent(receivedate) +
        "&buydate=" +
        encodeURIComponent(buydate) +
        "&itempdmcode=" +
        encodeURIComponent(itempdmcode) +
        "&itemgroupId=" +
        encodeURIComponent(itemgroupId) +
        "&itemcolor=" +
        encodeURIComponent(itemcolor);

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
                            handleChangeBuyer(e.value);
                            loadStyle(e.value, 0);
                            loadColor(e.value);
                            loadStoreTypeOptions("0");
                            loadConsignmentOptions(e.value, 0, 0, 0, 0);
                            loadInvoiceOptions(e.value, 0, 0, 0);
                            loadSupplierNameOptions(e.value, 0, 0, 0);
                            loadItemPdmCodeOptions(e.value, 0, 0, 0);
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
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStoreTypeOptions("0");
                              loadStyle(selectedBuyer.value, e.value);
                              loadInvoiceOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0
                              );
                              loadConsignmentOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0,
                                0
                              );
                              loadSupplierNameOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0
                              );
                              loadItemPdmCodeOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0
                              );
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
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Style:
                    </label>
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
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.label,
                                0
                              );
                              loadConsignmentOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.label,
                                0,
                                0
                              );
                              loadItemPdmCodeOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.label,
                                0
                              );
                              loadSupplierNameOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.label,
                                0
                              );
                              setSelectedPo({ label: "", value: "" });
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e.label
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          // onInputChange={(e, value) => {
                          //   if (value !== "") {
                          //     loadPo(
                          //       selectedBuyer.value,
                          //       selectedSeason.value,
                          //       selectedStyle.value,
                          //       e
                          //     );
                          //   }
                          // }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Item Group:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemGroupData}
                          onChange={(e) => {
                            onChange(e.label);
                            loadSupplierNameOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );
                            loadInvoiceOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              0
                            );
                            loadConsignmentOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              0,
                              0
                            );
                            loadItemPdmCodeOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              0
                            );

                            setSelectedItemGroup({
                              label: e.label,
                              value: e.value,
                            });

                            //    handleChangeItemGroup(e.value);
                          }}
                          value={{
                            value: selectedItemGroup.value,
                            label: selectedItemGroup.label,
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
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );
                            loadConsignmentOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value,
                              0
                            );
                            loadItemPdmCodeOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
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

                            loadConsignmentOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              selectedSupplierName.value
                                ? selectedSupplierName.value
                                : 0,
                              e.label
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
                  <div className="col-md-4 text-right">
                    <label className="control-label">Consignment:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={consignmentOption ? consignmentOption : []}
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
                      name="consignment"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label ">Consignment :</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={consignmentOption ? consignmentOption : []}
                          onChange={(e) => {
                            loadConsignmentOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );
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
                      name="consignment"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div> */}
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Buy Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="toDates"
                      id="toDates"
                      value={buyDates}
                      onChange={(e) => {
                        setBuyDates(e.target.value);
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label">Item Color:</label>
                  </div>
                  <div className="col-md-8 ">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemColorData}
                          onChange={(e) => {
                            loadColor(selectedBuyer.value);
                            setSelectedItemColor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedItemColor.value,
                            label: selectedItemColor.label,
                          }}
                        />
                      )}
                      name="itemcolorid"
                      control={control}
                      ref={register({ required: true })}
                    />
                  </div>
                </div>
              </div>

              <div hidden className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Received To Date: </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="toDates"
                      id="toDates"
                      value={receivedToDates}
                      onChange={(e) => {
                        setReceivedToDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div hidden className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">
                      Inventory Entry Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="toDates"
                      id="toDates"
                      value={inventoryEntryDates}
                      onChange={(e) => {
                        setInventoryEntryDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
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

export default GrnReportPOWise;
