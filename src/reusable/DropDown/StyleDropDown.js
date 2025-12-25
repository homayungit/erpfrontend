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

function StyleDropDown({ onChange, control, errors, required, id }) {
  const classes = useStyles();
  const [data, setdatas] = useState([]);
  useEffect(() => {
    //debugger;
    //console.log(id);
    loadStyleOptions(id);
  }, [id]);
  const loadStyleOptions = (id) => {
    if (id) {
      return instance
        .post(`Common/GetDropDownStylebyBuyerId/${id}`)
        .then((res) => {
          setdatas(res.data.res);
        });
    }
  };
  const inputStyle = {
    width: "300px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      <Controller
        // name="style"
        // classes={{
        //   option: classes.option,
        // }}
        // defaultValue
        // render={(props) => (
        //   <Select
        //     style={inputStyle}
        //     options={data}
        //     isClearable
        //     onChange={onChange}
        //   />
        // )}
        // control={control}
        // rules={{ required }}
        name="style"
        classes={{
          option: classes.option,
        }}
        as={<Select style={inputStyle} options={data} isClearable />}
        styles={{
          // Fixes the overlapping problem of the component
          menu: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
        }}
        control={control}
        rules={{ required }}
        render={(props) => (
          <Select
            style={inputStyle}
            options={data}
            isClearable
            onChange={onChange}
          />
        )}
      />
      {errors.style ? (
        <span style={{ color: "hotpink" }}>Please Select Style</span>
      ) : null}
    </Fragment>
  );
}

export default React.memo(StyleDropDown);
