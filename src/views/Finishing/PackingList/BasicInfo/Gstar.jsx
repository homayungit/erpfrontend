import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ToastLoad from "src/reusable/ToastLoad";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import * as Yup from "yup";

function BasicInfoGstar({ stLoc, setStLoc }) {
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
      <br></br>
      <br></br>
      <div className="form-row">
        <div className="col-md-12">
          <div className="row">
            <div className="col-md-4 text-right required">
              <label className="control-label">ST LOC:</label>
            </div>
            <div className="col-md-8">
              <input
                type="text"
                style={inputStyle}
                name="stLoc"
                id="stLoc"
                defaultValue={stLoc}
                onChange={(e) => {
                  setStLoc(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default BasicInfoGstar;
