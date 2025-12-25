import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";

function Comments({ setData, data, idx }) {
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [myComments, setMyComments] = useState(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  return (
    <textarea
      rows="3"
      cols="55"
      autocomplete="off"
      style={{ fontSize: "14px" }}
      //   style={inputStyle}
      name="myComments"
      id="myComments"
      value={myComments === null ? "" : myComments}
      ref={register({ required: true })}
      onChange={(e) => {
        debugger;
        data[idx].comments = e.target.value === "" ? null : e.target.value;
        setMyComments(e.target.value);
        setData([...data]);
      }}
    />
  );
}

export default Comments;
