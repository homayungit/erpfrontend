import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";

function BasicInfoKontoor({
  productDescOption,
  selectedProductDesc,
  setSelectedProductDesc,
  getProductDesc,
  selectedBuyer,
  goodsDescription,
  setGoodsDescription,
  inspectionDate,
  setInspectionDate,
  packCtnType,
  setPackCtnType,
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
          <div className="form-group col-md-12 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label">Inspection Date/Date:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  type="date"
                  style={inputStyle}
                  name="InspDate"
                  id="InspDate"
                  defaultValue={inspectionDate}
                  onChange={(e) => {
                    setInspectionDate(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="row col-md-6">
          <div className="form-group col-md-12 pb-0">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label">Goods Description:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  type="text"
                  style={inputStyle}
                  name="goodsDescription"
                  id="goodsDescription"
                  defaultValue={goodsDescription}
                  onChange={(e) => {
                    setGoodsDescription(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
          <div className="form-group col-md-12">
            <div className="row p-0">
              <div className="col-md-4 text-right pb-0">
                <label className="control-label">Pack Ctn Type:</label>
              </div>
              <div className="col-md-8 pb-0">
                <input
                  type="text"
                  style={inputStyle}
                  name="packCtnType"
                  id="packCtnType"
                  defaultValue={packCtnType}
                  onChange={(e) => {
                    setPackCtnType(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default BasicInfoKontoor;
