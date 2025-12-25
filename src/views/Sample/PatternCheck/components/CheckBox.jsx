import React, { useContext, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";

function CheckBox({ setData, data, idx, idx2, idx3 }) {
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const [isDefaultCheckBox, setIsDefaultCheckBox] = useState(0);

  useEffect(() => {
    setIsDefaultCheckBox(
      data[idx].groupsoptions[idx2].options[idx3].checked
        ? data[idx].groupsoptions[idx2].options[idx3].checked
        : 0
    );
  }, []);

  // Handle Checkbox
  const handelChangeOptionCheckBox = (e) => {
    debugger;
    if (e.target.checked == true) {
      setIsDefaultCheckBox(1);

      data[idx].groupsoptions[idx2].options[idx3].checked = 1;
      setData([...data]);
    } else {
      data[idx].groupsoptions[idx2].options[idx3].checked = 0;
      setData([...data]);
      setIsDefaultCheckBox(0);
    }
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  return (
    <input
      style={{ height: "25px", width: "25px" }}
      type="checkbox"
      id="isDefault"
      name="isDefault"
      checked={
        // data[idx].groupsoptions[idx2].options[idx3].checked === 1
        //   ? "checked"
        //   :
        isDefaultCheckBox === 1 ? "checked" : ""
      }
      onChange={(e) => {
        debugger;
        handelChangeOptionCheckBox(e);
      }}
    />
  );
}

export default CheckBox;
