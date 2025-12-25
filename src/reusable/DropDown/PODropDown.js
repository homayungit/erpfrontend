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
function PODropDown({ onChange, control, errors, required, POData }) {
  const classes = useStyles();
  const inputStyle = {
    width: "300px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      <Controller
        name="pono_orderno"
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
        control={control}
        rules={{ required }}
        render={(props) => (
          <Select
            style={inputStyle}
            options={POData != null ? POData : null}
            isClearable
            onChange={onChange}
          />
        )}
      />

      {errors.season ? (
        <span style={{ color: "hotpink" }}>Please Select Season</span>
      ) : null}
    </Fragment>
  );
}

export default React.memo(PODropDown);
