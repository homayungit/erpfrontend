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

function WarehouseCreate() {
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

  const [companyBtnShowHide, setCompanyBtnShowHide] = useState(0);
  const [warehouseBtnShowHide, setWarehouseBtnShowHide] = useState(0);



  const [companyOption, setCompanyOption] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [warehouseOption, setWarehouseOption] = useState(null);
  const [selectedWarehouse, setSelectedWarehouse] = useState({
    label: "",
    value: "",
  });

  const [fromBin, setFromBin] = useState(0);
  const [toBin, setToBin] = useState(0);

  useEffect(() => {
    loadCompanyOptions();
  }, []);

  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadStore = (CompanyId) => {
    instance
      .post(`WarehouseStockReceived/get_warehouse/${
        encodeURIComponent(CompanyId)}`)
      .then((res) => setWarehouseOption(res.data.res));
  };

  const resetForm = (e) => {
    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setWarehouseOption([]);
    setSelectedWarehouse({ label: "", value: "" });
    loadCompanyOptions();

    setIsSubmitDisStoreSave(true);
    setIsSubmitDisStoreDel(false);

    setCompanyBtnShowHide(0);
    setWarehouseBtnShowHide(0);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const postAllData = () => {
    debugger;

    if (selectedCompany.value && selectedWarehouse.label) {
      const masterData = {};
      masterData.id = 0;
      masterData.companyid = selectedCompany.value;
      masterData.warehousename = selectedWarehouse.label
        ? selectedWarehouse.label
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

  const delAllData = (status) => {
    const masterData = {};
    masterData.companyid = selectedCompany.value;

    masterData.storeid = selectedWarehouse.value ? selectedWarehouse.value : 0;
    masterData.storename = selectedWarehouse.label;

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
    var WarehouseId = selectedWarehouse.value ? selectedWarehouse.value : "0";

    if (CompanyId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/WarehouseSticker/Warehouse.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&CompanyId=" +
        CompanyId +
        "&WarehouseId=" +
        WarehouseId +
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

                            setWarehouseOption([]);
                            setSelectedWarehouse({ label: "", value: "" });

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
                  {/* {companyBtnShowHide == 1 && selectedCompany.label && ( */}
                  {/* <div className="col-md-9">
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
                     
                    </div> */}
                  {/* )} */}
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
                    <label className="control-label required">
                      Warehouse:{" "}
                    </label>
                  </div>
                  <div className="col-md-2">
                    <Autocomplete
                      id={"combo-box-demo"}
                      freeSolo
                      autoComplete
                      includeInputInList
                      value={{
                        value: selectedWarehouse.value
                          ? selectedWarehouse.value
                          : 0,
                        label: selectedWarehouse.label
                          ? selectedWarehouse.label
                          : "",
                      }}
                      options={warehouseOption ? warehouseOption : []}
                      getOptionLabel={(option) =>
                        option
                          ? option.label === undefined
                            ? ""
                            : option.label
                          : ""
                      }
                      onChange={(e, val) => {
                        if (val) {
                          setSelectedWarehouse({
                            label:
                              val.value === 0 ? e.target.innerText : val.label,
                            value: val.value ? val.value : 0,
                          });

                          setWarehouseBtnShowHide(1);
                          setCompanyBtnShowHide(0);
                        }
                      }}
                      onInputChange={(e, value) => {
                        if (value) {
                          setSelectedWarehouse({ label: value, value: 0 });

                          setWarehouseBtnShowHide(1);
                          setCompanyBtnShowHide(0);
                        } else {
                          setSelectedWarehouse({ label: "", value: 0 });

                          setWarehouseBtnShowHide(0);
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
                  {parseInt(warehouseBtnShowHide) == 1 && (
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
                      {/* <button
                        style={{
                          fontWeight: "bold",
          
                          fontSize: "9px",
                          borderRadius: "5px",
                       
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
                      </button> */}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <br></br>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row justify-content-end">
                  <div className="pull-right">
                    {/* {selectedBinCard.label &&
                      parseInt(binCardBtnShowHide) == 0 && ( */}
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
                        // setIsSubmitDisabled(true);
                        postAllData();
                      }}
                      // disabled={isSubmitDisabled}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      SUBMIT
                    </button>
                    {/* )} */}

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
                    {/* {selectedBinCard.label && ( */}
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
                    {/* )} */}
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
export default WarehouseCreate;
