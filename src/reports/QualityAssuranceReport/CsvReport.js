import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import ReportBaseURL from "src/axios/ReportUrl";

function CsvReport() {
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [reqNoOption, setReqNoOption] = useState();
  const [selectedReqNo, setSelectedReqNo] = useState({ label: "", value: 0 });
  const [invoiceNoOption, setInvoiceNoOption] = useState();
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });
  const [itemNoOption, setItemNoOption] = useState();
  const [selectedItemNo, setSelectedItemNo] = useState({ label: "", value: 0 });
  const [itemCodeOption, setItemCodeOption] = useState();
  const [selectedItemCode, setSelectedItemCode] = useState({
    label: "",
    value: 0,
  });
  const [lotNoOption, setLotNoOption] = useState();
  const [selectedLotNo, setSelectedLotNo] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [isShow, setTIsShow] = useState(true);
  const [pdmItemCode, setPdmItemCode] = useState([]);
  const [selectedPdmItemCode, setSelectedPmItemCode] = useState({
    label: "",
    value: 0,
  });
  const [itemName, setItemName] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });

  const [machine, setMachine] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
  });

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadReqOptions = () => {
    var val = 0;
    instance
      .post(`Grn/req_no/${encodeURIComponent(val)}`)
      .then((res) => setReqNoOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(`Common/GetDropDownSeasonByBuyerID/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadInvoice = (val) => {
    instance
      .post(`Grn/invoice_for_inspection/${
        encodeURIComponent('0')}`)
      .then((res) => setInvoiceNoOption(res.data.res));
  };

  const handleChangeInvoice = (inv, search) => {
    setSelectedStyle({ label: "", value: 0 });

    var season = season;
    instance
      .post(`Grn/grn_style_by_grn_invoice/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(search)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeColor = (inv, color) => {
    setSelectedLotNo({ label: "", value: 0 });
    setSelectedPmItemCode({ label: "", value: 0 });
    setLotNoOption([]);

    instance
      .post(`Grn/grn_item_code_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}`)
      .then((res) => setPdmItemCode(res.data.res));
  };

  const loadItem = (inv, color, pdm) => {
    setSelectedLotNo({ label: "", value: 0 });
    setSelectedPmItemCode({ label: "", value: 0 });
    setLotNoOption([]);

    instance
      .post(`Grn/grn_item_name_by_from_RollDetails/${
        encodeURIComponent(inv)}/${
          encodeURIComponent(color)}/${
            encodeURIComponent(pdm)}`)
      .then((res) => setItemName(res.data.res));
  };

  const handleViews = () => {
    debugger;
    if (selectedInvoiceNo.label && selectedItemCode.label) {
      var invoice = selectedInvoiceNo.label ? selectedInvoiceNo.label : "0";
      var style = selectedStyle.label ? selectedStyle.label : "0";
      var fabricColor = selectedItemCode.label ? selectedItemCode.label : "0";
      var itemCode = selectedPdmItemCode.label
        ? selectedPdmItemCode.label
        : "0";
      var itemName = selectedItemName.label ? selectedItemName.label : "0";
      var buyerId = selectedBuyer.value ? selectedBuyer.value : "0";
      var seasonId = selectedSeason.value ? selectedSeason.value : "0";

      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "StoreRoom/CSV/Csv.aspx?";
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
        itemName +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId;

      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  const handleChangeItem = (invo, style) => {
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);
    instance
      .post(
        `Grn/grn_item_code_by_grn_invoice_itemno/${
          encodeURIComponent(invo)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(invo)}/${
                encodeURIComponent(invo)}`)
      .then((res) => setItemCodeOption(res.data.res));
  };

  const handleChangeItemCode = (inv, sty, color) => {
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);

    instance
      .post(
        `Grn/grn_lotno_by_grn_invoice_itemno_itemcode/${
          encodeURIComponent(inv)}/${
            encodeURIComponent(sty)}/${
              encodeURIComponent(color)}/${
                encodeURIComponent(color)}/${
                  encodeURIComponent(inv)}`)
                     .then((res) => setLotNoOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  useEffect(() => {
    loadInvoice();
    loadReqOptions();
    loadBuyerOptions();
    loadMachine();
  }, []);

  const loadMachine = () => {
    return instance
      .post(`Grn/get_inspection_machine`)
      .then((res) => setMachine(res.data.res));
  };

  const resetForm = () => {
    setSelectedReqNo({ label: "", value: 0 });
    setSelectedInvoiceNo({ label: "", value: 0 });
    //  setInvoiceNoOption([]);
    setSelectedItemNo({ label: "", value: 0 });
    setItemNoOption([]);
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    setSelectedLotNo({ label: "", value: 0 });
    setLotNoOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedPmItemCode({ label: "", value: 0 });
    setPdmItemCode([]);

    setSelectedItemName({ label: "", value: 0 });
    setItemName([]);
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              handleChangeBuyer(e.value);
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
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
                      </label>
                      <div className="col-md-8 ">
                        <Controller
                          control={control}
                          name="season"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={seasonOption}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Invoice:
                      </label>
                      <div className="col-md-8">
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
                              options={invoiceNoOption}
                              onChange={(e) => {
                                setSelectedInvoiceNo({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeInvoice(e.label, "0");
                                handleChangeItem(e.label, "0");
                                handleChangeItemCode(e.label, "0", "0");
                                // loadDataList(selectedBuyer.value,e.value,0);
                              }}
                              value={{
                                value: selectedInvoiceNo.value,
                                label: selectedInvoiceNo.label,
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
                      <label className="col-md-4  control-label">Style :</label>
                      <div className="col-md-8">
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
                                handleChangeItem(
                                  selectedInvoiceNo.label,
                                  e.value
                                );
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeItemCode(
                                  selectedInvoiceNo.label,
                                  e.label,
                                  "0"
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
                      <label className="control-label required">
                        Fabric Color:
                      </label>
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
                            options={itemCodeOption}
                            onChange={(e) => {
                              handleChangeItemCode(
                                selectedInvoiceNo.label,
                                e.label,
                                "0"
                              );
                              handleChangeColor(
                                selectedInvoiceNo.label,
                                e.label
                              );
                              loadItem(selectedInvoiceNo.label, e.label, "0");
                              setSelectedItemCode({
                                label: e.label,
                                value: e.value,
                              });
                              // loadDataList(e.value,0,0);
                            }}
                            value={{
                              value: selectedItemCode.value,
                              label: selectedItemCode.label,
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Item Code:</label>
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
                            options={pdmItemCode}
                            onChange={(e) => {
                              handleChangeItemCode(
                                selectedInvoiceNo.label,
                                selectedItemCode.label,
                                e.label
                              );
                              loadItem(
                                selectedInvoiceNo.label,
                                selectedItemCode.label,
                                e.label
                              );
                              setSelectedPmItemCode({
                                label: e.label,
                                value: e.value,
                              });
                              // loadDataList(e.value,0,0);
                            }}
                            value={{
                              value: selectedPdmItemCode.value,
                              label: selectedPdmItemCode.label,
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Item Name:</label>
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
                            options={itemName}
                            onChange={(e) => {
                              handleChangeItemCode(
                                selectedInvoiceNo.label,
                                selectedItemCode.label,
                                e.label
                              );
                              setSelectedItemName({
                                label: e.label,
                                value: e.value,
                              });
                              // loadDataList(e.value,0,0);
                            }}
                            value={{
                              value: selectedItemName.value,
                              label: selectedItemName.label,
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

                <div className="form-group col-md-3">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={handleViews}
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default CsvReport;
