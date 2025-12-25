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
function CapTypeGroupDropDown({ onChange, control, errors, required }) {
    const classes = useStyles();
    const [data, setdatas] = useState([]);
    useEffect(() => {
        loadCapTypeGroupOptions();
    }, []);
    const loadCapTypeGroupOptions = () => {
        return instance
            .post("Common/GetDropDownCaptypeGroup")
            .then((res) => setdatas(res.data.res));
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
                name="captypegroup"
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

            {errors.captypegroup ? (
                <span style={{ color: "hotpink" }}>Please Select CapType Group</span>
            ) : null}
        </Fragment>
    );
}

export default React.memo(CapTypeGroupDropDown);
