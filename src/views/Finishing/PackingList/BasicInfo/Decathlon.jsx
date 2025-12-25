import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";

function BasicInfoDecathlon({
  hangerType,
  setHangerType,
  handleHangerTypeChange,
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

  return (
    <>
      <ToastLoad />
      <div className="form-row">
        <div className="row col-md-4">
          <div className="col-md-4 text-right pb-0">
            <label className="control-label required">Hanger Type:</label>
          </div>
          <div className="col-md-8">
            <input
              type="radio"
              value="WOH"
              checked={hangerType === "WOH"}
              onChange={handleHangerTypeChange}
            />{" "}
            <span>Without Hanger</span>
            <input
              style={{ marginLeft: "8px", color: "blue" }}
              type="radio"
              value="WH"
              checked={hangerType === "WH"}
              onChange={handleHangerTypeChange}
            />{" "}
            <span>With Hanger</span>
          </div>
        </div>
      </div>
    </>
  );
}
export default BasicInfoDecathlon;
