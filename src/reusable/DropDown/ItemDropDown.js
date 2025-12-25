import React, { Fragment, useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Controller } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import Select from "react-select";

const useStyles = makeStyles({
  option: {
    fontSize: 15,
    "& > span": {
      marginRight: 10,
      fontSize: 18,
    },
  },
});

function ItemDropDown({ onChange, control, errors, required, itemData }) {
  const classes = useStyles();
  //const [data, setdatas] = useState([]);
  // useEffect(() => {
  //     //debugger;
  //     //console.log(styleId);
  //     loadItemOptions(id)
  // }, [id])
  // const loadItemOptions = (id) => {
  //     return instance.post(`Common/GetDropDownItemByStyleId/${id}`).then((res) => { setdatas(res.data.res) });
  // };
  const inputStyle = {
    width: "300px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      <Controller
        name="item"
        classes={{
          option: classes.option,
        }}
        styles={{
          // Fixes the overlapping problem of the component
          menu: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
        }}
        render={(props) => (
          <Select
            style={inputStyle}
            options={itemData}
            isClearable
            onChange={onChange}
          />
        )}
        control={control}
        rules={{ required }}
      />
    </Fragment>
  );
}

export default React.memo(ItemDropDown);
