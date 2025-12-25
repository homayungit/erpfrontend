import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import ReportBaseURL from "src/axios/ReportUrl";

function StoreCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.50rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  const [isSubmitDisStoreSave, setIsSubmitDisStoreSave] = useState(true);
  const [isSubmitDisStoreDel, setIsSubmitDisStoreDel] = useState(false);

  const [isSubmitDisRackSave, setIsSubmitDisRackSave] = useState(true);
  const [isSubmitDisRackDel, setIsSubmitDisRackDel] = useState(false);

  const [isSubmitDisPositionSave, setIsSubmitDisPositionSave] = useState(true);
  const [isSubmitDisPositionDel, setIsSubmitDisPositionDel] = useState(false);

  const [isSubmitDisLevelSave, setIsSubmitDisLevelSave] = useState(true);
  const [isSubmitDisLevelDel, setIsSubmitDisLevelDel] = useState(false);

  const [isSubmitDisBinSave, setIsSubmitDisBinSave] = useState(true);
  const [isSubmitDisBinDel, setIsSubmitDisBinDel] = useState(false);

  const [companyBtnShowHide, setCompanyBtnShowHide] = useState(0);
  const [storeBtnShowHide, setStoreBtnShowHide] = useState(0);
  const [rackBtnShowHide, setRackBtnShowHide] = useState(0);
  const [positionBtnShowHide, setPositionBtnShowHide] = useState(0);
  const [levelBtnShowHide, setLevelBtnShowHide] = useState(0);
  const [binBtnShowHide, setBinBtnShowHide] = useState(0);
  const [binCardBtnShowHide, setBinCardBtnShowHide] = useState(0);
  const [fromToBinEnableDis, setFromToBinEnableDis] = useState(false);


  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [storeOption, setStoreOption] = useState(null);
  const [selectedStore, setSelectedStore] = useState({
    label: "",
    value: "",
  });

  const [rackOption, setRackOption] = useState(null);
  const [selectedRack, setSelectedRack] = useState({
    label: "",
    value: "",
  });

  const [positionOption, setPositionOption] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState({
    label: "",
    value: "",
  });

  const [levelOption, setLevelOption] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState({
    label: "",
    value: "",
  });

  const [binOption, setBinOption] = useState(null);
  const [selectedBin, setSelectedBin] = useState({
    label: "",
    value: "",
  });

  const [binCardOption, setBinCardOption] = useState(null);
  const [selectedBinCard, setSelectedBinCard] = useState({
    label: "",
    value: "",
  });

  const [fromBin, setFromBin] = useState(0);
  const [toBin, setToBin] = useState(0);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("ChallanCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ChallanCreate", String(reloadCount + 1));
    //   window.location.reload();.
    // } else {
    //   localStorage.removeItem("ChallanCreate");
    // }

    loadCompanyOptions();
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadStore = (CompanyId) => {
    instance
      .post(`Store/get_store_by_company/${
        encodeURIComponent(CompanyId)}`)
      .then((res) => setStoreOption(res.data.res));
  };

  const loadRack = (CompanyId, StoreId) => {
    instance
      .post(`Store/get_rack_by_store/${
        encodeURIComponent(CompanyId)}/${
          encodeURIComponent(StoreId)}`)
      .then((res) => setRackOption(res.data.res));
  };

  const loadPosition = (CompanyId, StoreId, RackId) => {
    instance
      .post(`Store/get_position_by_rack/${
        encodeURIComponent(CompanyId)}/${
          encodeURIComponent(StoreId)}/${
            encodeURIComponent(RackId)}`)
      .then((res) => setPositionOption(res.data.res));
  };

  const loadLevel = (CompanyId, StoreId, RackId, PositionId) => {
    instance
      .post(
        `Store/get_level_by_position/${
          encodeURIComponent(CompanyId)}/${
            encodeURIComponent(StoreId)}/${
              encodeURIComponent(RackId)}/${
                encodeURIComponent(PositionId)}`
      )
      .then((res) => setLevelOption(res.data.res));
  };

  const loadBin = (CompanyId, StoreId, RackId, PositionId, LevelId) => {
    instance
      .post(
        `Store/get_bin_by_level/${
          encodeURIComponent(CompanyId)}/${
            encodeURIComponent(StoreId)}/${
              encodeURIComponent(RackId)}/${
                encodeURIComponent(PositionId)}/${
                  encodeURIComponent(LevelId)}`
      )
      .then((res) => setBinOption(res.data.res));
  };

  const loadBinCard = (
    CompanyId,
    StoreId,
    RackId,
    PositionId,
    LevelId,
    BinId
  ) => {
    instance
      .post(
        `Store/get_bin_card_by_bin/${
          encodeURIComponent(CompanyId)}/${
            encodeURIComponent(StoreId)}/${
              encodeURIComponent(RackId)}/${
                encodeURIComponent(PositionId)}/${
                  encodeURIComponent(LevelId)}/${
                    encodeURIComponent(BinId)}`
      )
      .then((res) => setBinCardOption(res.data.res));
  };

  const resetForm = (e) => {
    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setStoreOption([]);
    setSelectedStore({ label: "", value: "" });
    setRackOption([]);
    setSelectedRack({ label: "", value: "" });
    setPositionOption([]);
    setSelectedPosition({ label: "", value: "" });
    setLevelOption([]);
    setSelectedLevel({ label: "", value: "" });
    setBinOption([]);
    setSelectedBin({ label: "", value: "" });
    setBinCardOption([]);
    setSelectedBinCard({ label: "", value: "" });
    loadCompanyOptions();
    setFromBin(0);
    setToBin(0);

    setIsSubmitDisStoreSave(true);
    setIsSubmitDisStoreDel(false);
    setIsSubmitDisRackSave(true);
    setIsSubmitDisRackDel(false);
    setIsSubmitDisPositionSave(true);
    setIsSubmitDisPositionDel(false);
    setIsSubmitDisLevelSave(true);
    setIsSubmitDisLevelDel(false);
    setIsSubmitDisBinSave(true);
    setIsSubmitDisBinDel(false);
    setCompanyBtnShowHide(0);
    setStoreBtnShowHide(0);
    setRackBtnShowHide(0);
    setPositionBtnShowHide(0);
    setLevelBtnShowHide(0);
    setBinBtnShowHide(0);
    setBinCardBtnShowHide(0);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const postAllData = () => {
    debugger;

    if (selectedCompany.value && selectedStore.label) {
      const masterData = {};
      masterData.companyid = selectedCompany.value;

      masterData.storeid = selectedStore.value ? selectedStore.value : 0;
      masterData.storename = selectedStore.label;

      masterData.rackid = selectedRack.value ? selectedRack.value : 0;
      masterData.rackname = selectedRack.label ? selectedRack.label : "";

      masterData.positionid = selectedPosition.value
        ? selectedPosition.value
        : 0;
      masterData.positionname = selectedPosition.label
        ? selectedPosition.label
        : "";

      masterData.levelid = selectedLevel.value ? selectedLevel.value : 0;
      masterData.levelname = selectedLevel.label ? selectedLevel.label : "";

      masterData.binid = selectedBin.value ? selectedBin.value : 0;
      masterData.binname = selectedBin.label ? selectedBin.label : "";

      masterData.bincardid = selectedBinCard.value ? selectedBinCard.value : 0;
      masterData.bincardname = selectedBinCard.label
        ? selectedBinCard.label
        : "";

      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.remarks = "";
      masterData.delstatus = "";
      masterData.frombin = fromBin ? fromBin : 0;
      masterData.tobin = toBin ? toBin : 0;

      const master = { ...masterData, ...globalValue };

      instance
        .post("Store/AddUpdateStore", JSON.stringify(master))
        .then((res) => {
          var vMasterId = parseInt(res.data);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              resetForm();
              // backToList();
            }, 1000);
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not saved`);
          }
        });
    } else {
      toast.error(`Please Select All Required Fields`);
    }
  };

  const delAllData = (status) => {
    const masterData = {};
    masterData.companyid = selectedCompany.value;

    masterData.storeid = selectedStore.value ? selectedStore.value : 0;
    masterData.storename = selectedStore.label;

    masterData.rackid = selectedRack.value ? selectedRack.value : 0;
    masterData.rackname = selectedRack.label ? selectedRack.label : "";

    masterData.positionid = selectedPosition.value ? selectedPosition.value : 0;
    masterData.positionname = selectedPosition.label
      ? selectedPosition.label
      : "";

    masterData.levelid = selectedLevel.value ? selectedLevel.value : 0;
    masterData.levelname = selectedLevel.label ? selectedLevel.label : "";

    masterData.binid = selectedBin.value ? selectedBin.value : 0;
    masterData.binname = selectedBin.label ? selectedBin.label : "";

    masterData.bincardid = selectedBinCard.value ? selectedBinCard.value : 0;
    masterData.bincardname = selectedBinCard.label ? selectedBinCard.label : "";

    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = "";
    masterData.delstatus = status;

    const master = { ...masterData, ...globalValue };

    instance.post("Store/DeleteStore", JSON.stringify(master)).then((res) => {
      var vMasterId = parseInt(res.data);
      if (parseInt(vMasterId) > 0) {
        toast.success(`Successfully Deleted`);

        setTimeout(function () {
          resetForm();
          // backToList();
        }, 1000);
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Data not deleted`);
      }
    });
  };

  const generateSticker = (Status) => {
    var CompanyId = selectedCompany.value;
    var StoreId = selectedStore.value ? selectedStore.value : "0";
    var RackId = selectedRack.value ? selectedRack.value : "0";
    var PositionId = selectedPosition.value ? selectedPosition.value : "0";
    var LevelId = selectedLevel.value ? selectedLevel.value : "0";
    var BinId = selectedBin.value ? selectedBin.value : "0";
    var BinCardId = selectedBinCard.value ? selectedBinCard.value : "0";

    if (CompanyId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "StoreRoom/StoreRackBinStickerGen/StoreRackBinStickerGen.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&CompanyId=" +
        CompanyId +
        "&StoreId=" +
        StoreId +
        "&RackId=" +
        RackId +
        "&PositionId=" +
        PositionId +
        "&LevelId=" +
        LevelId +
        "&BinId=" +
        BinId +
        "&BinCardId=" +
        BinCardId +
        "&Status=" +
        Status;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error(`Please Select Company`);
    }
  };

  return (
    <div className="container-fluid m-0 col-md-12">
      <ToastLoad />

      <div id="poList" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right pl-2">
                    <label className="control-label required">Company: </label>
                  </div>
                  <div className="col-md-2">
                    <Controller
                      control={control}
                      name="company"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });

                            setStoreOption([]);
                            setSelectedStore({ label: "", value: "" });
                            setRackOption([]);
                            setSelectedRack({ label: "", value: "" });
                            setPositionOption([]);
                            setSelectedPosition({ label: "", value: "" });
                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });

                            setCompanyBtnShowHide(1);

                            loadStore(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                        />
                      )}
                    />
                  </div>
                  {companyBtnShowHide == 1 && selectedCompany.label && (
                    <div className="col-md-9">
                      <button
                        style={{
                          fontWeight: "bold",
                          // height: "38px",
                          fontSize: "9px",
                          borderRadius: "5px",
                          // marginTop: "-4px",
                          // marginBottom: "-5px",
                        }}
                        type="button"
                        className="btn btn-info btn-sm"
                        onClick={() => {
                          generateSticker("GET_ALL");
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                      >
                        GEN STICKER
                      </button>
                      {/* <button
                        style={{
                          fontWeight: "bold",
                          // height: "38px",
                          fontSize: "9px",
                          borderRadius: "5px",
                          // marginTop: "-4px",
                          // marginBottom: "-5px",
                        }}
                        type="button"
                        className="btn btn-info btn-sm"
                        onClick={() => {
                          generateSticker("GET_COMPANY_WISE");
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                      >
                        GEN SINGLE STICKER
                      </button> */}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div
              className="form-row"
              style={{
                marginLeft: "15px",
              }}
            >
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-1 text-right pl-1">
                    <label className="control-label required">Store: </label>
                  </div>
                  <div className="col-md-2">
                    <Autocomplete
                      id={"combo-box-demo"}
                      freeSolo
                      autoComplete
                      includeInputInList
                      value={{
                        value: selectedStore.value ? selectedStore.value : 0,
                        label: selectedStore.label ? selectedStore.label : "",
                      }}
                      options={storeOption ? storeOption : []}
                      getOptionLabel={(option) =>
                        option
                          ? option.label === undefined
                            ? ""
                            : option.label
                          : ""
                      }
                      onChange={(e, val) => {
                        if (val) {
                          setSelectedStore({
                            label:
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setRackOption([]);
                          setSelectedRack({ label: "", value: "" });
                          setPositionOption([]);
                          setSelectedPosition({ label: "", value: "" });
                          setLevelOption([]);
                          setSelectedLevel({ label: "", value: "" });
                          setBinOption([]);
                          setSelectedBin({ label: "", value: "" });
                          setBinCardOption([]);
                          setSelectedBinCard({ label: "", value: "" });
                          setIsSubmitDisStoreSave(true);
                          setIsSubmitDisStoreDel(false);

                          setStoreBtnShowHide(1);
                          setCompanyBtnShowHide(0);

                          loadRack(
                            selectedCompany.value,
                            val.value ? val.value : 0
                          );
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedStore({ label: value, value: 0 });

                          setRackOption([]);
                          setSelectedRack({ label: "", value: "" });
                          setPositionOption([]);
                          setSelectedPosition({ label: "", value: "" });
                          setLevelOption([]);
                          setSelectedLevel({ label: "", value: "" });
                          setBinOption([]);
                          setSelectedBin({ label: "", value: "" });
                          setBinCardOption([]);
                          setSelectedBinCard({ label: "", value: "" });
                          setIsSubmitDisStoreSave(false);
                          setIsSubmitDisStoreDel(true);

                          setStoreBtnShowHide(1);
                          setCompanyBtnShowHide(0);
                        } else {
                          setSelectedStore({ label: "", value: 0 });

                          setRackOption([]);
                          setSelectedRack({ label: "", value: "" });
                          setPositionOption([]);
                          setSelectedPosition({ label: "", value: "" });
                          setLevelOption([]);
                          setSelectedLevel({ label: "", value: "" });
                          setBinOption([]);
                          setSelectedBin({ label: "", value: "" });
                          setBinCardOption([]);
                          setSelectedBinCard({ label: "", value: "" });

                          setStoreBtnShowHide(0);
                          setCompanyBtnShowHide(1);
                        }
                      }}
                      style={{
                        background: "white",
                        color: "black",
                        borderRadius: "4px",
                      }}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          inputProps={{
                            ...params.inputProps,
                            style: { fontSize: 14 },
                          }}
                          variant="standard"
                        />
                      )}
                    />
                  </div>
                  {parseInt(storeBtnShowHide) == 1 && (
                    <div className="col-md-9">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        style={{
                          borderRadius: "4px",
                        }}
                        onClick={(e) => {
                          setIsSubmitDisStoreSave(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisStoreSave}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        style={{
                          borderRadius: "4px",
                        }}
                        onClick={(e) => {
                          setIsSubmitDisStoreDel(true);
                          delAllData("DelStore");
                        }}
                        disabled={isSubmitDisStoreDel}
                      >
                        {" "}
                        <i className="fa fa-trash"></i>
                      </button>
                      <button
                        style={{
                          fontWeight: "bold",
                          // height: "38px",
                          fontSize: "9px",
                          borderRadius: "5px",
                          // marginTop: "-4px",
                          // marginBottom: "-5px",
                        }}
                        type="button"
                        className="btn btn-info btn-sm"
                        onClick={() => {
                          generateSticker("GET_ALL");
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                      >
                        GEN STICKER
                      </button>
                      <button
                        style={{
                          fontWeight: "bold",
                          // height: "38px",
                          fontSize: "9px",
                          borderRadius: "5px",
                          // marginTop: "-4px",
                          // marginBottom: "-5px",
                        }}
                        type="button"
                        className="btn btn-info btn-sm"
                        onClick={() => {
                          generateSticker("GET_STORE");
                        }}
                        data-toggle="tooltip"
                        data-placement="Back"
                      >
                        GEN SINGLE STICKER
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {selectedStore.label && (
              <div
                className="form-row"
                style={{
                  marginLeft: "25px",
                }}
              >
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-1 text-right pl-1">
                      <label className="control-label">Rack: </label>
                    </div>
                    <div className="col-md-2">
                      <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedRack.value ? selectedRack.value : 0,
                          label: selectedRack.label ? selectedRack.label : "",
                        }}
                        options={rackOption ? rackOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, val) => {
                          debugger;
                          if (val) {
                            setSelectedRack({
                              label:
                                val.value === 0
                                  ? e.target.innerText
                                  : val.label,
                              value: val.value ? val.value : 0,
                            });

                            setPositionOption([]);
                            setSelectedPosition({ label: "", value: "" });
                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });
                            setIsSubmitDisRackSave(true);
                            setIsSubmitDisRackDel(false);

                            setStoreBtnShowHide(0);
                            setRackBtnShowHide(1);

                            loadPosition(
                              selectedCompany.value,
                              selectedStore.value,
                              val.value ? val.value : 0
                            );
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value !== "") {
                            setSelectedRack({ label: value, value: 0 });

                            setPositionOption([]);
                            setSelectedPosition({ label: "", value: "" });
                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });
                            setIsSubmitDisRackSave(false);
                            setIsSubmitDisRackDel(true);

                            setStoreBtnShowHide(0);
                            setRackBtnShowHide(1);
                          } else {
                            setSelectedRack({ label: "", value: 0 });

                            setPositionOption([]);
                            setSelectedPosition({ label: "", value: "" });
                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });

                            setStoreBtnShowHide(1);
                            setRackBtnShowHide(0);
                          }
                        }}
                        style={{
                          background: "white",
                          color: "black",
                          borderRadius: "4px",
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    </div>
                    {parseInt(rackBtnShowHide) == 1 && (
                      <div className="col-md-9">
                        <button
                          className="btn btn-primary btn-sm"
                          style={{
                            borderRadius: "4px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisRackSave(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisRackSave}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{
                            borderRadius: "4px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisRackDel(true);
                            delAllData("DelRack");
                          }}
                          disabled={isSubmitDisRackDel}
                        >
                          {" "}
                          <i className="fa fa-trash"></i>
                        </button>
                        <button
                          style={{
                            fontWeight: "bold",
                            // height: "38px",
                            fontSize: "9px",
                            borderRadius: "5px",
                            // marginTop: "-4px",
                            // marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info btn-sm"
                          onClick={() => {
                            generateSticker("GET_ALL");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN STICKER
                        </button>
                        <button
                          style={{
                            fontWeight: "bold",
                            // height: "38px",
                            fontSize: "9px",
                            borderRadius: "5px",
                            // marginTop: "-4px",
                            // marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info btn-sm"
                          onClick={() => {
                            generateSticker("GET_RACK");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN SINGLE STICKER
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {selectedStore.label && selectedRack.label && (
              <div
                className="form-row"
                style={{
                  marginLeft: "35px",
                }}
              >
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-1 text-right pl-1">
                      <label className="control-label">Position:</label>
                    </div>
                    <div className="col-md-2">
                      <Autocomplete
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedPosition.value
                            ? selectedPosition.value
                            : "",
                          label: selectedPosition.label
                            ? selectedPosition.label
                            : "",
                        }}
                        options={positionOption ? positionOption : []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, val) => {
                          if (val) {
                            setSelectedPosition({
                              label:
                                val.value === 0
                                  ? e.target.innerText
                                  : val.label,
                              value: val.value ? val.value : 0,
                            });

                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });
                            setIsSubmitDisPositionSave(true);
                            setIsSubmitDisPositionDel(false);

                            setRackBtnShowHide(0);
                            setPositionBtnShowHide(1);

                            loadLevel(
                              selectedCompany.value,
                              selectedStore.value,
                              selectedRack.value,
                              val.value ? val.value : 0
                            );
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (value) {
                            setSelectedPosition({ label: value, value: 0 });

                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });
                            setIsSubmitDisPositionSave(false);
                            setIsSubmitDisPositionDel(true);

                            setRackBtnShowHide(0);
                            setPositionBtnShowHide(1);
                          } else {
                            setSelectedPosition({ label: "", value: 0 });

                            setLevelOption([]);
                            setSelectedLevel({ label: "", value: "" });
                            setBinOption([]);
                            setSelectedBin({ label: "", value: "" });
                            setBinCardOption([]);
                            setSelectedBinCard({ label: "", value: "" });

                            setRackBtnShowHide(1);
                            setPositionBtnShowHide(0);
                          }
                        }}
                        style={{
                          background: "white",
                          color: "black",
                          borderRadius: "4px",
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    </div>
                    {parseInt(positionBtnShowHide) == 1 && (
                      <div className="col-md-9">
                        <button
                          className="btn btn-primary btn-sm"
                          style={{
                            borderRadius: "4px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisPositionSave(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisPositionSave}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          style={{
                            borderRadius: "4px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisPositionDel(true);
                            delAllData("DelPosition");
                          }}
                          disabled={isSubmitDisPositionDel}
                        >
                          {" "}
                          <i className="fa fa-trash"></i>
                        </button>
                        <button
                          style={{
                            fontWeight: "bold",
                            // height: "38px",
                            fontSize: "9px",
                            borderRadius: "5px",
                            // marginTop: "-4px",
                            // marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info btn-sm"
                          onClick={() => {
                            generateSticker("GET_ALL");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN STICKER
                        </button>
                        <button
                          style={{
                            fontWeight: "bold",
                            // height: "38px",
                            fontSize: "9px",
                            borderRadius: "5px",
                            // marginTop: "-4px",
                            // marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info btn-sm"
                          onClick={() => {
                            generateSticker("GET_POSITION");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN SINGLE STICKER
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {selectedStore.label &&
              selectedRack.label &&
              selectedPosition.label && (
                <div
                  className="form-row"
                  style={{
                    marginLeft: "45px",
                  }}
                >
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-1 text-right pl-1">
                        <label className="control-label">Level: </label>
                      </div>
                      <div className="col-md-2">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedLevel.value
                              ? selectedLevel.value
                              : "",
                            label: selectedLevel.label
                              ? selectedLevel.label
                              : "",
                          }}
                          options={levelOption ? levelOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, val) => {
                            if (val) {
                              setSelectedLevel({
                                label:
                                  val.value === 0
                                    ? e.target.innerText
                                    : val.label,
                                value: val.value ? val.value : 0,
                              });

                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });
                              setIsSubmitDisLevelSave(true);
                              setIsSubmitDisLevelDel(false);

                              setPositionBtnShowHide(0);
                              setLevelBtnShowHide(1);

                              loadBin(
                                selectedCompany.value,
                                selectedStore.value,
                                selectedRack.value,
                                selectedPosition.value,
                                val.value ? val.value : 0
                              );
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value) {
                              setSelectedLevel({
                                label: value,
                                value: 0,
                              });

                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });
                              setIsSubmitDisLevelSave(false);
                              setIsSubmitDisLevelDel(true);

                              setPositionBtnShowHide(0);
                              setLevelBtnShowHide(1);
                            } else {
                              setSelectedLevel({ label: "", value: 0 });

                              setBinOption([]);
                              setSelectedBin({ label: "", value: "" });
                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              setPositionBtnShowHide(1);
                              setLevelBtnShowHide(0);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            borderRadius: "4px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                      {parseInt(levelBtnShowHide) == 1 && (
                        <div className="col-md-9">
                          <button
                            className="btn btn-primary btn-sm"
                            style={{
                              borderRadius: "4px",
                            }}
                            onClick={(e) => {
                              setIsSubmitDisLevelSave(true);
                              postAllData();
                            }}
                            disabled={isSubmitDisLevelSave}
                          >
                            {" "}
                            <i className="fa fa-floppy-o "></i>
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            style={{
                              borderRadius: "4px",
                            }}
                            onClick={(e) => {
                              setIsSubmitDisLevelDel(true);
                              delAllData("DelLevel");
                            }}
                            disabled={isSubmitDisLevelDel}
                          >
                            {" "}
                            <i className="fa fa-trash"></i>
                          </button>
                          <button
                            style={{
                              fontWeight: "bold",
                              // height: "38px",
                              fontSize: "9px",
                              borderRadius: "5px",
                              // marginTop: "-4px",
                              // marginBottom: "-5px",
                            }}
                            type="button"
                            className="btn btn-info btn-sm"
                            onClick={() => {
                              generateSticker("GET_ALL");
                            }}
                            data-toggle="tooltip"
                            data-placement="Back"
                          >
                            GEN STICKER
                          </button>
                          <button
                            style={{
                              fontWeight: "bold",
                              // height: "38px",
                              fontSize: "9px",
                              borderRadius: "5px",
                              // marginTop: "-4px",
                              // marginBottom: "-5px",
                            }}
                            type="button"
                            className="btn btn-info btn-sm"
                            onClick={() => {
                              generateSticker("GET_LEVEL");
                            }}
                            data-toggle="tooltip"
                            data-placement="Back"
                          >
                            GEN SINGLE STICKER
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            {selectedStore.label &&
              selectedRack.label &&
              selectedPosition.label &&
              selectedLevel.label && (
                <div
                  className="form-row"
                  style={{
                    marginLeft: "55px",
                  }}
                >
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-1 text-right pl-1">
                        <label className="control-label">Bin: </label>
                      </div>
                      <div className="col-md-2">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedBin.value ? selectedBin.value : "",
                            label: selectedBin.label ? selectedBin.label : "",
                          }}
                          options={binOption ? binOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, val) => {
                            if (val) {
                              setSelectedBin({
                                label:
                                  val.value === 0
                                    ? e.target.innerText
                                    : val.label,
                                value: val.value ? val.value : 0,
                              });

                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });
                              setIsSubmitDisBinSave(true);
                              setIsSubmitDisBinDel(false);

                              setLevelBtnShowHide(0);
                              setBinBtnShowHide(1);
                              setFromToBinEnableDis(true);
                              setFromBin(0);
                              setToBin(0);

                              loadBinCard(
                                selectedCompany.value,
                                selectedStore.value,
                                selectedRack.value,
                                selectedPosition.value,
                                selectedLevel.value,
                                val.value ? val.value : 0
                              );
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value) {
                              setSelectedBin({ label: value, value: 0 });

                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });
                              setIsSubmitDisBinSave(false);
                              setIsSubmitDisBinDel(true);

                              setLevelBtnShowHide(0);
                              setBinBtnShowHide(1);

                              setFromToBinEnableDis(true);
                              setFromBin(0);
                              setToBin(0);
                            } else {
                              setSelectedBin({ label: "", value: 0 });

                              setBinCardOption([]);
                              setSelectedBinCard({ label: "", value: "" });

                              setLevelBtnShowHide(1);
                              setBinBtnShowHide(0);
                              setFromToBinEnableDis(false);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            borderRadius: "4px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                      <div className="form-group col-md-2">
                        <div className="row">
                          <div className="col-lg-6 text-right">
                            <label className="control-label">From Bin:</label>
                          </div>
                          <div className="col-lg-6">
                            <input
                              autocomplete="off"
                              type="number"
                              style={inputStyle}
                              name="securitylock"
                              id="securitylock"
                              value={fromBin ? fromBin : ""}
                              ref={register({ required: true })}
                              onChange={(e) => {
                                if (e.target.value) {
                                  setFromBin(e.target.value);
                                  setBinBtnShowHide(1);
                                  setIsSubmitDisBinSave(false);
                                  setIsSubmitDisBinDel(true);
                                } else {
                                  setFromBin(0);
                                  setBinBtnShowHide(0);
                                  setIsSubmitDisBinSave(true);
                                  setIsSubmitDisBinDel(false);
                                }
                              }}
                              readOnly={
                                fromToBinEnableDis == true ? true : false
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-2">
                        <div className="row">
                          <div className="col-lg-6 text-right">
                            <label className="control-label">To Bin:</label>
                          </div>
                          <div className="col-lg-6">
                            <input
                              autocomplete="off"
                              type="number"
                              style={inputStyle}
                              name="securitylock"
                              id="securitylock"
                              value={toBin ? toBin : ""}
                              ref={register({ required: true })}
                              onChange={(e) => {
                                setToBin(e.target.value);
                              }}
                              readOnly={
                                fromToBinEnableDis == true ? true : false
                              }
                            />
                          </div>
                        </div>
                      </div>
                      {parseInt(binBtnShowHide) == 1 && (
                        <div className="col-md-5">
                          <button
                            className="btn btn-primary btn-sm"
                            style={{
                              borderRadius: "4px",
                            }}
                            onClick={(e) => {
                              setIsSubmitDisBinSave(true);
                              postAllData();
                            }}
                            disabled={isSubmitDisBinSave}
                          >
                            {" "}
                            <i className="fa fa-floppy-o "></i>
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            style={{
                              borderRadius: "4px",
                            }}
                            onClick={(e) => {
                              setIsSubmitDisBinDel(true);
                              delAllData("DelBin");
                            }}
                            disabled={isSubmitDisBinDel}
                          >
                            {" "}
                            <i className="fa fa-trash"></i>
                          </button>
                          <button
                            style={{
                              fontWeight: "bold",
                              // height: "38px",
                              fontSize: "9px",
                              borderRadius: "5px",
                              // marginTop: "-4px",
                              // marginBottom: "-5px",
                            }}
                            type="button"
                            className="btn btn-info btn-sm"
                            onClick={() => {
                              generateSticker("GET_ALL");
                            }}
                            data-toggle="tooltip"
                            data-placement="Back"
                          >
                            GEN STICKER
                          </button>
                          <button
                            style={{
                              fontWeight: "bold",
                              // height: "38px",
                              fontSize: "9px",
                              borderRadius: "5px",
                              // marginTop: "-4px",
                              // marginBottom: "-5px",
                            }}
                            type="button"
                            className="btn btn-info btn-sm"
                            onClick={() => {
                              generateSticker("GET_BIN");
                            }}
                            data-toggle="tooltip"
                            data-placement="Back"
                          >
                            GEN SINGLE STICKER
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            {selectedStore.label &&
              selectedRack.label &&
              selectedPosition.label &&
              selectedLevel.label &&
              selectedBin.label && (
                <div
                  className="form-row"
                  style={{
                    marginLeft: "65px",
                  }}
                >
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-1 text-right pl-1">
                        <label className="control-label">Bin Card: </label>
                      </div>
                      <div className="col-md-2">
                        <Autocomplete
                          id={"combo-box-demo"}
                          freeSolo
                          autoComplete
                          includeInputInList
                          value={{
                            value: selectedBinCard.value
                              ? selectedBinCard.value
                              : "",
                            label: selectedBinCard.label
                              ? selectedBinCard.label
                              : "",
                          }}
                          options={binCardOption ? binCardOption : []}
                          getOptionLabel={(option) =>
                            option
                              ? option.label === undefined
                                ? ""
                                : option.label
                              : ""
                          }
                          onChange={(e, val) => {
                            if (val) {
                              setSelectedBinCard({
                                label:
                                  val.value === 0
                                    ? e.target.innerText
                                    : val.label,
                                value: val.value ? val.value : 0,
                              });
                              setIsSubmitDisabled(false);

                              setBinBtnShowHide(0);
                            }
                          }}
                          onInputChange={(e, value) => {
                            if (value) {
                              setSelectedBinCard({ label: value, value: 0 });
                              setIsSubmitDisabled(false);

                              setBinBtnShowHide(0);
                            } else {
                              setSelectedBinCard({ label: "", value: 0 });
                              setIsSubmitDisabled(true);

                              setBinBtnShowHide(1);
                            }
                          }}
                          style={{
                            background: "white",
                            color: "black",
                            borderRadius: "4px",
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              inputProps={{
                                ...params.inputProps,
                                style: { fontSize: 14 },
                              }}
                              variant="standard"
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            <br></br>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row justify-content-end">
                  <div className="pull-right">
                    {selectedBinCard.label &&
                      parseInt(binCardBtnShowHide) == 0 && (
                        <button
                          className="btn btn-primary"
                          style={{
                            // fontWeight: "bold",
                            // height: "38px",
                            fontSize: "11px",
                            borderRadius: "5px",
                            marginTop: "-4px",
                            marginBottom: "-5px",
                          }}
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                          SUBMIT
                        </button>
                      )}

                    <button
                      style={{
                        // fontWeight: "bold",
                        // height: "38px",
                        fontSize: "11px",
                        borderRadius: "5px",
                        marginTop: "-4px",
                        marginBottom: "-5px",
                      }}
                      className="btn btn-danger"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{
                        // fontWeight: "bold",
                        // height: "38px",
                        fontSize: "11px",
                        borderRadius: "5px",
                        marginTop: "-4px",
                        marginBottom: "-5px",
                      }}
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                    {selectedBinCard.label && (
                      <>
                        <button
                          style={{
                            // fontWeight: "bold",
                            // height: "38px",
                            fontSize: "11px",
                            borderRadius: "5px",
                            marginTop: "-4px",
                            marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info"
                          onClick={() => {
                            generateSticker("GET_ALL");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN STICKER
                        </button>
                        <button
                          style={{
                            // fontWeight: "bold",
                            // height: "38px",
                            fontSize: "11px",
                            borderRadius: "5px",
                            marginTop: "-4px",
                            marginBottom: "-5px",
                          }}
                          type="button"
                          className="btn btn-info"
                          onClick={() => {
                            generateSticker("GET_BINCARD");
                          }}
                          data-toggle="tooltip"
                          data-placement="Back"
                        >
                          GEN SINGLE STICKER
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default StoreCreate;
