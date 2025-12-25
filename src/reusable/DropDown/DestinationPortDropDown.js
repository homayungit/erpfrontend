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
function DestinationPortDropDown({
  onChange,
  control,
  errors,
  required,
  Value,
}) {
  const classes = useStyles();
  const [data, setdatas] = useState([]);
  const [val, setval] = useState();
  const [lab, setlab] = useState();
  useEffect(() => {
    loadDestinationPortOptions();
  }, []);

  const loadDestinationPortOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationPort")
      .then((res) => setdatas(res.data.res));
  };
  if (data != null) {
    // data
    //     .filter((a) => a.value == Value)
    //     .map((f) => (
    //         setval(f.value),
    //         setlab(f.lable)
    //     ))

    // const z = data.find(obj => {
    //     return obj.value === Value
    // })

    var x = data.filter((v) => v.value === Value);

    console.log(x.map((x) => x.value));
    console.log(x.map((x) => x.label));
  }
  const inputStyle = {
    width: "300px",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  return (
    <Fragment>
      <Controller
        name="destinationport"
        classes={{
          option: classes.option,
        }}
        control={control}
        as={<Select style={inputStyle} options={data} isClearable />}
        rules={{ required }}
        styles={{
          // Fixes the overlapping problem of the component
          menu: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
        }}
        render={(props) => (
          // <Select style={inputStyle} options={data} isClearable onChange={onChange} defaultValue={data != null ? data.filter(v => v.value === Value) : null} />
          <Select
            style={inputStyle}
            options={data}
            isClearable
            onChange={onChange}
            //defaultValue={data != null ? data.filter(v => v.value === Value) : null} />
            defaultValue={[{ value: val, label: lab }]}
          />
        )}
      />
      {errors.destinationport ? (
        <span style={{ color: "hotpink" }}>Please Select Destination Port</span>
      ) : null}
    </Fragment>
  );
}

export default React.memo(DestinationPortDropDown);
