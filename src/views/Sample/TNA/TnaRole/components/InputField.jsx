import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";

function InputField({ placeholder, setState, state }) {
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    fontSize: "1.5rem",
  };

  // useEffect(() => {
  //   setIsDefaultCheckBox(
  //     data[idx].groupsoptions[idx2].options[idx3].checked
  //       ? data[idx].groupsoptions[idx2].options[idx3].checked
  //       : 0
  //   );
  // }, []);

  return (
    <input
      className="form-control"
      id={placeholder}
      placeholder={placeholder}
      type="number"
      style={inputStyle1}
      name={placeholder}
      min="1"
      max="100"
      // defaultValue={roleName ? roleName : ""}
      value={state ? state : ""}
      onChange={(e) => {
        setState(e.target.value);
      }}
    />
  );
}

export default InputField;
