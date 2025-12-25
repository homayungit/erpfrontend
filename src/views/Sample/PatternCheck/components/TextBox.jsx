import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";

function TextBox({ setData, data, idx, idx2, idx3 }) {
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [optionName, setOptionName] = useState(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  return (
    <input
      autocomplete="off"
      type="text"
      style={inputStyle}
      name="optionName"
      id="optionName"
      value={
        data[idx].groupsoptions[idx2].options[idx3].text
          ? data[idx].groupsoptions[idx2].options[idx3].text
          : optionName === null
          ? ""
          : optionName
      }
      ref={register({ required: true })}
      onChange={(e) => {
        debugger;
        data[idx].groupsoptions[idx2].options[idx3].text =
          e.target.value === "" ? null : e.target.value;
        setOptionName(e.target.value);
        setData([...data]);
      }}
    />
  );
}

export default TextBox;
