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

function StyleWiseMaterial2() {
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

  const [itemGroupData, setItemGroupData] = useState([]);
  const [selectedItemGroup, setSelectedItemGroup] = useState({
    label: "",
    value: "",
  });

  const [PoOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [itemNameOption, setItemNameOption] = useState();
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });

  const [itemColorOption, setItemColorOption] = useState();
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });
  const [itemPdmCodeOption, setItemPdmCodeOption] = useState();
  const [selectedItemPdmCode, setSelectedItemPdmCode] = useState({
    label: "",
    value: 0,
  });

  const [buydateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState([]);
  const [bulkBuyDate, setBulkBuyDate] = useState("0");
  const [bulkBuyDateLabel, setBulkBuyDateLabel] = useState("0");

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
    loadStoreTypeOptions();
  }, []);

  const loadStoreTypeOptions = (Id) => {
    instance
      .post(`Common/get_itemgroup_by_requisitionid/${encodeURIComponent(0)}`)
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
    setItemNameOption([]);
    setSelectedItemName({ label: "", value: 0 });
    setSelectedItemColor({ label: "", value: 0 });
    setItemColorOption([]);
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
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setBuyDateOption([]);

    var buyerid = byr;
    var seasonid = season ? season : 0;
    instance
      .post(`Grn/GetDropDownGrnStyleByBuyerSeason/${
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

  // const loadSupplierNameOptions = (byr, sgn, styl) => {
  //   var buyerid = byr;
  //   var seasonid = sgn;
  //   var style = styl;

  //   instance
  //     .post(
  //       `Common/GetGoodsReceivedDropDownSupplier/${buyerid}/${seasonid}/${style}`
  //     )
  //     .then((res) => setSupplierNameOption(res.data.res));
  //   // setSelectedSupplierName({ label: "", value: 0 });
  // };

  const getBuyDate = (season, style) => {
    setBuyDateOption([]);
    setSelectedBuyDate([]);

    instance
      .post(`Grn/get_buydate/${
      encodeURIComponent(selectedBuyer.value)}/${
        encodeURIComponent(season)}/${
          encodeURIComponent(style)}`)
      .then((res) => setBuyDateOption(res.data.res));
  };

  const loadItemName = (byr, sgn, styl, buydate, pdm) => {
    setSelectedItemName({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var buydate = buydate == undefined || buydate == "" ? "0" : buydate;
    var style = styl == undefined || styl == "" ? "0" : styl;
    var pdm = pdm == undefined || pdm == "" ? "0" : pdm;

    instance
      .post(
        `Grn/GetDropDownGrnItemName/${
      encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(buydate)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(pdm)}`
  )
      .then((res) => setItemNameOption(res.data.res));
  };

  const loadItemColor = (byr, sgn, styl, buydate, pdm, item) => {
    setSelectedItemColor({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var buydate = buydate == undefined || buydate == "" ? "0" : buydate;
    var style = styl == undefined || styl == "" ? "0" : styl;
    var pdm = pdm == undefined || pdm == "" ? "0" : pdm;
    var item = item == undefined || item == "" ? "0" : item;

    instance
      .post(
        `Grn/GetDropDownGrnItemColor/${
       
      encodeURIComponent(buyerid)}/${
        encodeURIComponent(seasonid)}/${
          encodeURIComponent(buydate)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(pdm)}/${
                encodeURIComponent(item)}`
  )
      .then((res) => setItemColorOption(res.data.res));
  };

  const loadPo = (styl) => {
    debugger;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var style = styl ? styl : "0";

    instance
      .post(`Grn/GetDropDownPo/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(seasonid)}/${
            encodeURIComponent(style)}`)
      .then((res) => setPoOption(res.data.res));
  };

  const loadItemPdmCodeOptions = (byr, sgn, styl, suplr) => {
    setSelectedItemPdmCode({ label: "", value: 0 });
    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;
    var supplierid = suplr;

    instance
      .post(
        `Grn/GetDropDownGrnItemPdmCode/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(supplierid)}`
      )
      .then((res) => setItemPdmCodeOption(res.data.res));
    // setSelectedBuyer({ label: "", value: 0 });
  };

  const resetForm = (e) => {
    setReceivedDates("");
    setBuyDates("");
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setItemNameOption([]);
    setSelectedItemName({ label: "", value: 0 });
    setItemPdmCodeOption([]);
    setSelectedItemPdmCode({ label: "", value: 0 });
    setSupplierNameOption([]);
    setSelectedSupplierName({ label: "", value: 0 });
    setItemColorOption([]);
    setSelectedItemColor({ label: "", value: 0 });
    setBulkBuyDateLabel("0");
    setSelectedItemGroup({ label: "", value: 0 });
    setSelectedBuyDate([]);
    setBuyDateOption([]);
    setBulkBuyDate("0");

    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");
  };

  const handleViews = () => {
    debugger;
    if (
      selectedBuyer.value > 0 &&
      selectedSeason.value 
      // && selectedStyle.label
    ) {
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var seasonid = selectedSeason.value ? selectedSeason.value : 0;
      var buydate = bulkBuyDateLabel ? bulkBuyDateLabel : "0";
      var styleid = selectedStyle.label ? selectedStyle.label : "0";
      var pdm = selectedItemPdmCode.label ? selectedItemPdmCode.label : "0";
      var item = selectedItemName.label ? selectedItemName.label : "0";
      var itemColor = selectedItemColor.label ? selectedItemColor.label : "0";
      var itemGroupid = selectedItemGroup.value ? selectedItemGroup.value : "0";
      var pono = selectedPo.label ? selectedPo.label : "0";

      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Merchandising/StyleWiseMaterial2/StyleWiseMaterial2.aspx?";
        src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&buydate=" +
        buydate +
        "&styleid=" +
        styleid +
        "&pdm=" +
        pdm +
        "&item=" +
        item +
        "&itemColor=" +
        itemColor +
        "&itemGroupid=" +
        itemGroupid +
        "&pono=" +
        pono;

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
                            // loadStyle(e.value, 0);
                            // loadConsignmentOptions(e.value, 0, 0, 0);
                            // loadItemName(e.value, 0, 0, 0,0);
                            // loadItemColor(e.value, 0, 0, 0,0,0);
                            // loadSupplierNameOptions(e.value, 0, 0);
                            // loadItemPdmCodeOptions(e.value, 0, 0, 0);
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
                              loadStyle(selectedBuyer.value, e.value);
                              getBuyDate(e.value, "0");
                              loadItemName(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0,
                                0
                              );
                              loadItemColor(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0,
                                0,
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
                    <label className="col-md-4  control-label">Buy Date:</label>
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
                                var buydateGrp = e.value;
                                var buydateLbl = e.label;
                                setBulkBuyDate(buydateGrp);
                                setBulkBuyDateLabel(buydateLbl);
                                loadItemName(
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  selectedSeason.value
                                    ? selectedSeason.value
                                    : 0,
                                  buydateLbl,
                                  0,
                                  0
                                );
                                loadItemColor(
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  selectedSeason.value
                                    ? selectedSeason.value
                                    : 0,
                                  buydateLbl,
                                  0,
                                  0,
                                  0,
                                  0
                                );
                              } else {
                                setBulkBuyDate("0");
                                setBulkBuyDateLabel("0");
                                setSelectedBuyDate([]);
                                loadItemName(
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  selectedSeason.value
                                    ? selectedSeason.value
                                    : 0,
                                  0,
                                  0,
                                  0
                                );
                                loadItemColor(
                                  selectedBuyer.value ? selectedBuyer.value : 0,
                                  selectedSeason.value
                                    ? selectedSeason.value
                                    : 0,
                                  buydateLbl,
                                  0,
                                  0,
                                  0,
                                  0
                                );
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
                    <label className="col-md-4  control-label">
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
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedPo({ label: "", value: "" });

                              loadPo(e.label);
                              loadItemName(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                bulkBuyDateLabel,
                                e.label,
                                0
                              );
                              loadItemColor(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                bulkBuyDateLabel,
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
                            loadItemName(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              bulkBuyDateLabel,
                              selectedStyle.label,
                              e.label
                            );
                            loadItemColor(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              bulkBuyDateLabel,
                              selectedStyle.label,
                              e.label,
                              0
                            );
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
                    <label className="control-label">Item Name:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemNameOption ? itemNameOption : []}
                          onChange={(e) => {
                            setSelectedItemName({
                              label: e.label,
                              value: e.value,
                            });
                            loadItemColor(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              bulkBuyDateLabel,
                              selectedStyle.label,
                              selectedItemPdmCode.label,
                              e.label
                            );
                          }}
                          value={{
                            value: selectedItemName.value,
                            label: selectedItemName.label,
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
                    <label className="control-label">Item Color:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={itemColorOption ? itemColorOption : []}
                          onChange={(e) => {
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
                      name="consignment"
                      control={control}
                      ref={register({ required: true })}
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
              <div className="form-group pull-right col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Po No:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={PoOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedPo({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPo.value,
                            label: selectedPo.label,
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

              <div className="form-group col-md-9">
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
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

export default StyleWiseMaterial2;
