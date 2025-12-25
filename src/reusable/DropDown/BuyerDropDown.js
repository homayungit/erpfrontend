import React, { Fragment, useEffect, useRef, useState } from "react";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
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

function BuyerDropDown({ onChange, control, errors, required, defaultID }) {
  const classes = useStyles();
  const refReactSelect = useRef();
  const [data, setdatas] = useState([]);
  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setdatas(res.data.res));
  };
  // if (data) {
  //     console.log(data.filter(v => v.value == defaultID))

  // }
  const inputStyle = {
    width: "300px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      {data && (
        <Fragment>
          <Controller
            name="buyer"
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
            defaultValue
            render={(props) => (
              <Select
                style={inputStyle}
                options={data}
                isClearable
                onChange={onChange}
              />
            )}
            control={control}
            rules={{ required }}
          />

          {errors.buyer ? (
            <span style={{ color: "hotpink" }}>Please Select Buyer</span>
          ) : null}
        </Fragment>
      )}
    </Fragment>
  );
}
export default React.memo(BuyerDropDown);
