import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";

function BasicInfoColumbia({
  selectedBuyer,
  productDescOption,
  setProductDescOption,
  shipmentInfoOption,
  selectedProductDesc,
  setSelectedProductDesc,
  selectedShipmentInfo,
  setSelectedShipmentInfo,
  brPiOption,
  setBrPiOption,
  selectedBrPi,
  setSelectedBrPi,
  shipDestinationOption,
  setShipDestinationOption,
  selectedShipDestination,
  setSelectedShipDestination,
  invoicenoOption,
  setInvoicenoOption,
  selectedInvoiceno,
  setSelectedInvoiceno,
  getInvoiceno,
  getBrPi,
  getShipDestination,
}) {
  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  return (
    <>
      <ToastLoad />
      <div className="form-row">
        <div className="row col-md-6">
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">
                  Product Description:
                </label>
              </div>
              <div className="col-md-8">
                <Autocomplete
                  // readOnly={isReadOnly}
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedProductDesc.value
                      ? selectedProductDesc.value
                      : "",
                    label: selectedProductDesc.label
                      ? selectedProductDesc.label
                      : "",
                  }}
                  options={productDescOption ? productDescOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, value) => {
                    if (e) {
                      e.preventDefault();
                      var dddd =
                        e.target.value === 0
                          ? e.target.innerText
                          : e.target.value;

                      setSelectedProductDesc({
                        label: dddd,
                        value: dddd,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value !== "") {
                      setSelectedProductDesc({
                        label: value,
                        value: value,
                      });
                      //getProductDesc(selectedBuyer.value, value);
                    }
                  }}
                  style={{
                    // width: auto,
                    background: "white",
                    color: "black",
                    // fontWeight: 300,
                    fontSize: "28px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      // type="number"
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
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">Ship Destination:</label>
              </div>
              <div className="col-md-8">
                <Autocomplete
                  // readOnly={isReadOnly}
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedShipDestination.value
                      ? selectedShipDestination.value
                      : "",
                    label: selectedShipDestination.label
                      ? selectedShipDestination.label
                      : "",
                  }}
                  options={shipDestinationOption ? shipDestinationOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, value) => {
                    if (e) {
                      e.preventDefault();
                      var dddd =
                        e.target.value === 0
                          ? e.target.innerText
                          : e.target.value;

                      setSelectedShipDestination({
                        label: dddd,
                        value: dddd,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value !== "") {
                      setSelectedShipDestination({
                        label: value,
                        value: value,
                      });
                      getShipDestination(selectedBuyer.value, value);
                    }
                  }}
                  style={{
                    // width: auto,
                    background: "white",
                    color: "black",
                    // fontWeight: 300,
                    fontSize: "28px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      // type="number"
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
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Invoice No:</label>
              </div>
              <div className="col-md-8">
                <Autocomplete
                  // readOnly={isReadOnly}
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedInvoiceno.value
                      ? selectedInvoiceno.value
                      : "",
                    label: selectedInvoiceno.label
                      ? selectedInvoiceno.label
                      : "",
                  }}
                  options={invoicenoOption ? invoicenoOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, value) => {
                    if (e) {
                      e.preventDefault();
                      var dddd =
                        e.target.value === 0
                          ? e.target.innerText
                          : e.target.value;

                      setSelectedInvoiceno({
                        label: dddd,
                        value: dddd,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value !== "") {
                      setSelectedInvoiceno({
                        label: value,
                        value: value,
                      });
                      getInvoiceno(selectedBuyer.value, value);
                    }
                  }}
                  style={{
                    // width: auto,
                    background: "white",
                    color: "black",
                    // fontWeight: 300,
                    fontSize: "28px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      // type="number"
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
        <div className="row col-md-6">
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Shipment To:</label>
              </div>
              <div className="col-md-8">
                <Autocomplete
                  // readOnly={isReadOnly}
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedShipmentInfo.value
                      ? selectedShipmentInfo.value
                      : "",
                    label: selectedShipmentInfo.label
                      ? selectedShipmentInfo.label
                      : "",
                  }}
                  options={shipmentInfoOption ? shipmentInfoOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, value) => {
                    if (e) {
                      e.preventDefault();
                      var dddd =
                        e.target.value === 0
                          ? e.target.innerText
                          : e.target.value;

                      setSelectedShipmentInfo({
                        label: dddd,
                        value: dddd,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value !== "") {
                      setSelectedShipmentInfo({
                        label: value,
                        value: value,
                      });
                      //getShipmentInfo(selectedBuyer.value, value);
                    }
                  }}
                  style={{
                    // width: auto,
                    background: "white",
                    color: "black",
                    // fontWeight: 300,
                    fontSize: "28px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      // type="number"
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

          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label ">BR/PI:</label>
              </div>
              <div className="col-md-8">
                <Autocomplete
                  // readOnly={isReadOnly}
                  id={"combo-box-demo"}
                  freeSolo
                  autoComplete
                  includeInputInList
                  value={{
                    value: selectedBrPi.value ? selectedBrPi.value : "",
                    label: selectedBrPi.label ? selectedBrPi.label : "",
                  }}
                  options={brPiOption ? brPiOption : []}
                  getOptionLabel={(option) =>
                    option
                      ? option.label === undefined
                        ? ""
                        : option.label
                      : ""
                  }
                  onChange={(e, value) => {
                    if (e) {
                      e.preventDefault();
                      var dddd =
                        e.target.value === 0
                          ? e.target.innerText
                          : e.target.value;

                      setSelectedBrPi({
                        label: dddd,
                        value: dddd,
                      });
                    }
                  }}
                  onInputChange={(e, value) => {
                    if (value !== "") {
                      setSelectedBrPi({
                        label: value,
                        value: value,
                      });
                      getBrPi(selectedBuyer.value, value);
                    }
                  }}
                  style={{
                    // width: auto,
                    background: "white",
                    color: "black",
                    // fontWeight: 300,
                    fontSize: "28px",
                  }}
                  renderInput={(params) => (
                    <TextField
                      // type="number"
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
      </div>
    </>
  );
}
export default BasicInfoColumbia;
