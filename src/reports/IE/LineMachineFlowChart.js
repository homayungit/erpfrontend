import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";
import Select from "react-select";

import ToastLoad from "src/reusable/ToastLoad";

import * as Yup from "yup";

require("../IE/styles.css");

function LinePaperLayout() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    // todate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [workStationOption, setworkStationOption] = useState();
  const [selectedWorkStation, setSelectedWorkStation] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleValue, setStyleValue] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [sizeValue, setSizeValue] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });

  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });
  const [selectedTotalWS, setSelectedTotalWS] = useState({
    label: "",
    value: "",
  });
  const [wsnData, setWSNData] = useState([]);

  const [totalWSValue, setTotalWSValue] = useState(null);

  const [masterBulletinId, setMasterBulletinId] = useState(0);
  const [itemValue, setItemValue] = useState(null);

  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const [paperMasterId, setPaperMasterId] = useState();


  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
  }, []);

  const loadSeasonOptions = (buyerId) => {
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    return instance
      .post(`Common/get_season_by_buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeOperation = (value) => {
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);

    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    var item = selectedItem.value;
    var operation = value;
    instance
      .post(
        `Common/get_approved_size_by_buyerid_styleid_itemid_operation/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(item)}/${
                encodeURIComponent(operation)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setLineValue(null);
    return instance
      .post(`Common/GetCompanyWiseFloow/${
        encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const loadLine = (floorID) => {
    setSelectedLine({ label: "", value: "" });

    var companyid = selectedCompany.value;
    return instance
      .post(
        `MasterLineInfo/get_line_by_floor_company_cascade/${
          encodeURIComponent(companyid)}/${
            encodeURIComponent(floorID)}`
      )
      .then((res) => setLineValue(res.data.res));
  };

  const clickHandler = (e) => {
    e.preventDefault();
    debugger;
    if (
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedFloor.value &&
      selectedItem.value &&
      selectedSize.value &&
      selectedStyle.value &&
      selectedWorkStation.value &&
      selectedSeason.value
    ) {
      const id = parseInt(paperMasterId);
      if (id) {
        handleView(id);
      } else {
        toast.error("Line Details not found !!!");
        debugger;
      }
    } else {
      toast.error("Please Select All Required Fields..!!!");
      debugger;
    }
  };

  const handleView = (id) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "IE/MasterPaperLayout/MCFlowChart.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "1";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerId = selectedBuyer.value;
    var seasonId = value;

    instance
      .post(`Common/GetIeDropDownStyleApprovedList/${
        encodeURIComponent(buyerId)}/${
          encodeURIComponent(seasonId)}`)
      //   .post(`Common/GetDropDownStyleApprovedList/${id}`)
      .then((res) => setStyleValue(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);

    var buyerid = selectedBuyer.value;
    var styleid = value;
    instance
      .post(`Common/GetDropDownItembyStyleIdApproved/${
        encodeURIComponent(buyerid)}/${
          encodeURIComponent(styleid)}`)
      .then((res) => setItemValue(res.data.res));
  };

  // const handleChangeItem = (value) => {

  //     setSelectedSize({ label: "", value: "" });
  //     setSelectedSize({ label: "", value: "" });
  //     setSelectedSize({ label: "", value: "" });
  //     setSelectedSize({ label: "", value: "" });
  //     setSizeValue(null);
  //     setworkStationOption({ label: "", value: "" });
  //     setSelectedWorkStation({ label: "", value: "" });
  //     setworkStationOption(null);
  //     var item = value;
  //     var buyer = selectedBuyer.value;
  //     var style = selectedStyle.value;
  //     instance
  //         .post(
  //             `Common/GetDropDownApprovedSizeByBuyerIdStyleIdItemIdCopy/${buyer}/${style}/${item}`
  //         )
  //         .then((res) => setSizeValue(res.data.res));
  // };

  const handleChangeItem = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    setTotalWSValue(null);

    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_approved_operation_by_buyerid_styleid_itemid/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  // const handelChangeWorkStation = (value) => {

  //     setworkStationOption({ label: "", value: "" });
  //     setSelectedWorkStation({ label: "", value: "" });
  //     setworkStationOption(null);
  //     var buyerid = selectedBuyer.value;
  //     var Styleid = selectedStyle.value;
  //     var itemid = selectedItem.value;
  //     var sizedi = value;
  //     instance
  //         .post(`Common/GetDropDownApprovedWorkStationByBuyerIdStyleIdItemId/${buyerid}/${Styleid}/${itemid}/${sizedi}`)
  //         .then((res) => setworkStationOption(res.data.res));

  // };

  const handelChangeWorkStation = (value) => {
    setworkStationOption({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setworkStationOption(null);
    var company = selectedCompany.value;
    var floor = selectedFloor.value;
    var line = selectedLine.value;
    var buyerid = selectedBuyer.value;
    var Styleid = selectedStyle.value;
    var itemid = selectedItem.value;
    var sizedi = value;
    instance
      .post(
        `Common/GetDropDownApprovedWorkStationByBuyerIdStyleIdItemId/${
          encodeURIComponent(company)}/${
            encodeURIComponent(buyerid)}/${
              encodeURIComponent(Styleid)}/${
                encodeURIComponent(itemid)}/${
                  encodeURIComponent(sizedi)}/${
                    encodeURIComponent(floor)}/${
                      encodeURIComponent(line)}`
      )
      .then((res) => setworkStationOption(res.data.res));
  };

  const FindMasterPaperLayoutExist = (
    companyid,
    floorid,
    lineid,
    buyerid,
    styleid,
    itemid,
    sizeid,
    totalwsn
  ) => {
    var resultMaster;
    instance
      .post(
        `MasterLineInfo/GetLineMasterIDByBuyerStyleItemSizeWSN/${
          encodeURIComponent(companyid)}/${
            encodeURIComponent(floorid)}/${
              encodeURIComponent(lineid)}/${
                encodeURIComponent(buyerid)}/${
                  encodeURIComponent(styleid)}/${
                    encodeURIComponent(itemid)}/${
                      encodeURIComponent(sizeid)}/${
                        encodeURIComponent(totalwsn)}`
      )
      .then((res) => {
        resultMaster = res.data.res;
        debugger;

        if (resultMaster) {
          setPaperMasterId(res.data.res.id);
        }
      });
  };

  const FindMasterPaperLayout = (
    buyerid,
    styleid,
    itemid,
    sizeid,
    totalwsn
  ) => {
    var resultMaster;
    instance
      .post(
        `MasterLineInfo/GetApprovedWsnByBuyerStyleItemSizeWS/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}/${
                encodeURIComponent(sizeid)}/${
                  encodeURIComponent(totalwsn)}`
      )
      .then((res) => {
        resultMaster = res.data.res;
        if (resultMaster) {
          setPaperMasterId(res.data.res.id);
        }
      });
  };

  const resetForm = (e) => {
    e.preventDefault();

    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);

    setSelecteCompany({ label: "", value: "" });
    setSelectedLine({ label: "", value: "" });
    setSelectedWorkStation({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setFloor(null);
    setPaperMasterId(null);
    reset({ buyer: null, fromdate: null, closedate: null });
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div
          //  id="collapseOne" className="collapse show" aria-labelledby="headingOne" data-parent="#accordion"
          >
            <div className="card-body">
              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        {" "}
                        Company:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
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
                            getOptionValue={(e) => e.value}
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({ label: "", value: "" }),

                                setSelectedStyle({ label: "", value: "" }),
                                setStyleValue(null),
                                setSelectedItem({ label: "", value: "" }),
                                setItemValue(null),
                                setSelectedSize({ label: "", value: "" }),
                                setSizeValue(null),
                                setSelectedLine({ label: "", value: "" }),
                                setSelectedWorkStation({
                                  label: "",
                                  value: "",
                                }),
                                setSelecteFloor({ label: "", value: "" }),
                                setFloor(null),
                                setPaperMasterId(null),
                                loadFloor(val.value),

                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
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
                      <label className="control-label required"> Floor: </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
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
                            getOptionValue={(e) => e.value}
                            options={floor ? floor : []}
                            onChange={(val) => {
                              onChange(
                                loadLine(val.value),
                                (val.value, val.label),
                                setSelecteFloor({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFloor.label,
                              value: selectedFloor.value,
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
                      <label className="control-label required">Line:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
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
                            getOptionValue={(e) => e.value}
                            options={lineValue ? lineValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedLine({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedLine.label,
                              value: selectedLine.value,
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
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              //   handleChangeBuyer(e.value);
                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              loadSeasonOptions(e.value);
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            // defaultValue={{

                            //     value: selectedBuyer.value,
                            //     label: selectedBuyer.label,
                            // }}
                          />
                        )}
                        name="buyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Season:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeBuyer(e.value);
                              // reset({season=""});
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            // defaultValue={{

                            //     value: selectedBuyer.value,
                            //     label: selectedBuyer.label,
                            // }}
                          />
                        )}
                        name="season"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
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
                            options={styleValue ? styleValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeStyle(val.value),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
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
                      <label className="control-label required">
                        GMT.Type:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="itemId"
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
                            options={itemValue ? itemValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeItem(val.value),
                                setSelectedItem({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedItem.label,
                              value: selectedItem.value,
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
                      <label className="control-label required">
                        Operation:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={operationValue ? operationValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                handleChangeOperation(val.value),
                                setSelectedOperation({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedOperation.label,
                              value: selectedOperation.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
                    </div>

                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="size"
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
                            options={sizeValue ? sizeValue : []}
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value, value.label, value.masterid),
                                handelChangeWorkStation(value.value),
                                setSelectedSize({
                                  label: value.label,
                                  value: value.value,
                                }),
                                // FindMasterPaperLayout(value.masterid)
                                setMasterBulletinId(value.masterid)
                              );
                            }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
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
                      <label className="control-label required">
                        Total Workstations:
                      </label>
                    </div>

                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="size"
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
                            options={workStationOption ? workStationOption : []}
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value, value.label, value.masterid),
                                FindMasterPaperLayoutExist(
                                  selectedCompany.value,
                                  selectedFloor.value,
                                  selectedLine.value,
                                  selectedBuyer.value,
                                  selectedStyle.value,
                                  selectedItem.value,
                                  selectedSize.value,
                                  value.label
                                ),

                                setSelectedWorkStation({
                                  label: value.label,
                                  value: value.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedWorkStation.label,
                              value: selectedWorkStation.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-6">
                  <div className="row">
                    <div className="col-lg-12">
                      <ul className="list-inline mb-1 pull-right">
                        <li className="list-inline-item">
                          <button
                            style={{ borderRadius: "5px" }}
                            className="btn btn-primary"
                            onClick={clickHandler}
                            data-placement="top"
                            data-toggle="collapse"
                            data-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>
                            Find
                          </button>
                        </li>
                        <li className="list-inline-item">
                          <button
                            style={{ borderRadius: "5px" }}
                            type="reset"
                            onClick={resetForm}
                            className="btn btn-danger"
                            data-toggle="tooltip"
                            data-placement="Reset"
                            title="Reset"
                          >
                            <i className="fa fa-repeat"> </i> Reset
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* <div
                style={{ background: "#b6e2b6", paddingTop: "5px" }}
                className="form-row"
              >
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-12">
                      <ul className="list-inline mb-1 pull-right">
                        <li className="list-inline-item">
                          <button
                            className="btn btn-primary"
                            onClick={clickHandler}
                            data-placement="top"
                            data-toggle="collapse"
                            data-target="#collapseOne"
                            aria-expanded="true"
                            aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>
                            Find
                          </button>
                        </li>
                        <li className="list-inline-item">
                          <button
                            type="reset"
                            onClick={resetForm}
                            className="btn btn-danger"
                            data-toggle="tooltip"
                            data-placement="Reset"
                            title="Reset"
                          >
                            <i className="fa fa-repeat"> </i> Reset
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default LinePaperLayout;
