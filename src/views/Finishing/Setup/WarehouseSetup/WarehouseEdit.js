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

function WarehouseEdit() {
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
    instance.post(`WarehouseLineCapacity/get_warehouse_by_id/${
      encodeURIComponent(Id)}`).then((res) => {
      var result = JSON.parse(res.data.res);

      if (result !== null) {
        setSelectedCompany({
          label: result[0].companyname,
          value: result[0].companyid,
        });
        setSelectedStore({
          label: result[0].warehousename,
          value: result[0].id,
        });
      }
    });
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  const resetForm = (e) => {
    pageReload();
  
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const postAllData = () => {
    debugger;

    if (selectedCompany.value && selectedStore.label) {
      const masterData = {};
      masterData.id = Id;
      masterData.companyid = selectedCompany.value;
      masterData.warehousename = selectedStore.label
        ? selectedStore.label
        : 0;

      masterData.active = 1;

      const master = { ...masterData, ...globalValue };

      instance
        .post("WarehouseLineCapacity/AddUpdateWarehouse", JSON.stringify(master))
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
                    <label className="control-label">Warehouse: </label>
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
export default WarehouseEdit;
