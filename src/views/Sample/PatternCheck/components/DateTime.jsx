import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
//require("../../../Store/GrnIssue/issue.css");

function DateTime({ setData, data, idx, idx2, idx3 }) {
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [optionName, setOptionName] = useState("");
  const [fromdates, setFromDates] = useState(null);

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const resetDateTime = () => {
    document.getElementById("reset").style.backgroundColor = "red";
    document.getElementById("reset").style.color = "white";
    setTimeout(() => {
      document.getElementById("reset").style.backgroundColor = "#efefef";
      document.getElementById("reset").style.color = "black";
    }, 50);
    setFromDates("");
    data[idx].groupsoptions[idx2].options[idx3].datetime = null;
    delete data[idx].groupsoptions[idx2].options[idx3].datetime;
    setData([...data]);
  };

  return (
    <div className="d-flex">
      <input
        type="datetime-local"
        style={inputStyle}
        name="fromdate"
        id="fromdate"
        value={
          data[idx].groupsoptions[idx2].options[idx3].datetime
            ? data[idx].groupsoptions[idx2].options[idx3].datetime
            : fromdates
        }
        onChange={(e) => {
          debugger;
          data[idx].groupsoptions[idx2].options[idx3].datetime =
            e.target.value === "" ? null : e.target.value;
          setFromDates(e.target.value);
          setData([...data]);
        }}
        ref={register}
      />

      <input
        style={{ border: "1px solid red", backgroundColor: "#efefef" }}
        id="reset"
        type="reset"
        value="Reset"
        onClick={resetDateTime}
      ></input>
    </div>
  );
}

export default DateTime;
