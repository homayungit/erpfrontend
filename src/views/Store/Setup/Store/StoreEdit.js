import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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

function StoreCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);

  const [isSubmitDisStoreSave, setIsSubmitDisStoreSave] = useState(true);
  const [isSubmitDisRackSave, setIsSubmitDisRackSave] = useState(true);
  const [isSubmitDisPositionSave, setIsSubmitDisPositionSave] = useState(true);
  const [isSubmitDisLevelSave, setIsSubmitDisLevelSave] = useState(true);
  const [isSubmitDisBinSave, setIsSubmitDisBinSave] = useState(true);
  const [isSubmitDisBinCardSave, setIsSubmitDisBinCardSave] = useState(true);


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

  useEffect(() => {
    // const reloadCount = localStorage.getItem("ChallanCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ChallanCreate", String(reloadCount + 1));
    //   window.location.reload();.
    // } else {
    //   localStorage.removeItem("ChallanCreate");
    // }

    // loadCompanyOptions();
    GetMasterByID();
  }, []);

  const GetMasterByID = async () => {
    debugger;
    instance.post(`Store/get_store_by_id/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);

      if (result !== null) {
        setSelectedCompany({
          label: result[0].companyname,
          value: result[0].companyid,
        });
        setSelectedStore({
          label: result[0].storename,
          value: result[0].storeid,
        });
        setSelectedRack({ label: result[0].rackname, value: result[0].rackid });
        setSelectedPosition({
          label: result[0].positionname,
          value: result[0].positionid,
        });
        setSelectedLevel({
          label: result[0].levelname,
          value: result[0].levelid,
        });
        setSelectedBin({ label: result[0].binname, value: result[0].binid });
        setSelectedBinCard({
          label: result[0].bincardname,
          value: result[0].bincardid,
        });
      }
    });
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const resetForm = (e) => {
    pageReload();
    // setCompanyOption([]);
    // setSelectedCompany({ label: "", value: "" });
    // setStoreOption([]);
    // setSelectedStore({ label: "", value: "" });
    // setRackOption([]);
    // setSelectedRack({ label: "", value: "" });
    // setPositionOption([]);
    // setSelectedPosition({ label: "", value: "" });
    // setLevelOption([]);
    // setSelectedLevel({ label: "", value: "" });
    // setBinOption([]);
    // setSelectedBin({ label: "", value: "" });
    // setBinCardOption([]);
    // setSelectedBinCard({ label: "", value: "" });
    // setIsSubmitDisStoreSave(true);
    // setIsSubmitDisRackSave(true);
    // setIsSubmitDisPositionSave(true);
    // setIsSubmitDisLevelSave(true);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const postAllData = (Status) => {
    debugger;

    if (selectedCompany.value) {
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
      masterData.delstatus = Status;

      const master = { ...masterData, ...globalValue };

      instance.post("Store/UpdateStore", JSON.stringify(master)).then((res) => {
        var vMasterId = parseInt(res.data);
        if (parseInt(vMasterId) > 0) {
          toast.success(`Successfully Updated`);

          setTimeout(function () {
            pageReload();
            // resetForm();
            // backToList();
          }, 2000);
        } else {
          setIsSubmitDisabled(false);
          toast.error(`Data not updated`);
        }
      });
    } else {
      toast.error(`Please Select All Required Fields`);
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
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label required">Company: </label>
                  </div>
                  <div className="col-md-5">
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

                            // loadStore(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                          isDisabled
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div
              className="form-row"
              style={{
                marginLeft: "15px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Store: </label>
                  </div>
                  <div className="col-md-5">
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

                          setIsSubmitDisStoreSave(true);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedStore({
                            label: value,
                            value: selectedStore.value,
                          });

                          setIsSubmitDisStoreSave(false);
                        } else {
                          setSelectedStore({ label: "", value: 0 });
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisStoreSave(true);
                        postAllData("UpdStore");
                      }}
                      disabled={isSubmitDisStoreSave}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="form-row"
              style={{
                marginLeft: "25px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Rack: </label>
                  </div>
                  <div className="col-md-5">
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
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setIsSubmitDisRackSave(true);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value !== "") {
                          setSelectedRack({
                            label: value,
                            value: selectedRack.value,
                          });

                          setIsSubmitDisRackSave(false);
                        } else {
                          setSelectedRack({ label: "", value: 0 });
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisRackSave(true);
                        postAllData("UpdRack");
                      }}
                      disabled={isSubmitDisRackSave}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="form-row"
              style={{
                marginLeft: "35px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Position:</label>
                  </div>
                  <div className="col-md-5">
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
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setIsSubmitDisPositionSave(true);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedPosition({
                            label: value,
                            value: selectedPosition.value,
                          });

                          setIsSubmitDisPositionSave(false);
                        } else {
                          setSelectedPosition({ label: "", value: 0 });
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisPositionSave(true);
                        postAllData("UpdPosition");
                      }}
                      disabled={isSubmitDisPositionSave}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="form-row"
              style={{
                marginLeft: "45px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Level: </label>
                  </div>
                  <div className="col-md-5">
                    <Autocomplete
                      id={"combo-box-demo"}
                      freeSolo
                      autoComplete
                      includeInputInList
                      value={{
                        value: selectedLevel.value ? selectedLevel.value : "",
                        label: selectedLevel.label ? selectedLevel.label : "",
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
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setIsSubmitDisLevelSave(true);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedLevel({
                            label: value,
                            value: selectedLevel.value,
                          });

                          setIsSubmitDisLevelSave(false);
                        } else {
                          setSelectedLevel({ label: "", value: 0 });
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisLevelSave(true);
                        postAllData("UpdLevel");
                      }}
                      disabled={isSubmitDisLevelSave}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="form-row"
              style={{
                marginLeft: "55px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Bin: </label>
                  </div>
                  <div className="col-md-5">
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
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setIsSubmitDisBinSave(true);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedBin({
                            label: value,
                            value: selectedBin.value,
                          });

                          setIsSubmitDisBinSave(false);
                        } else {
                          setSelectedBin({ label: "", value: 0 });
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisBinSave(true);
                        postAllData("UpdBin");
                      }}
                      disabled={isSubmitDisBinSave}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="form-row"
              style={{
                marginLeft: "65px",
              }}
            >
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-4 text-right pl-1">
                    <label className="control-label">Bin Card: </label>
                  </div>
                  <div className="col-md-5">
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
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });
                          setIsSubmitDisabled(false);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedBinCard({
                            label: value,
                            value: selectedBinCard.value,
                          });
                          setIsSubmitDisabled(false);
                        } else {
                          setIsSubmitDisabled(true);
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
                  <div className="col-md-3">
                    <button
                      className="btn btn-primary btn-sm"
                      style={{
                        borderRadius: "4px",
                      }}
                      onClick={(e) => {
                        setIsSubmitDisabled(true);
                        postAllData("UpdBinCard");
                      }}
                      disabled={isSubmitDisabled}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-7">
                <div className="row justify-content-end">
                  <div
                    className="pull-right"
                    // style={{ marginRight: "1.5em" }}
                  >
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      className="btn btn-danger"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      style={{ height: "38px", borderRadius: "5px" }}
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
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
