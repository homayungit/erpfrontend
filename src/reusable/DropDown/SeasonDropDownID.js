import React, { Fragment, useEffect, useState } from 'react'
import { makeStyles } from "@material-ui/core/styles";
import { Controller } from "react-hook-form";
import instance from 'src/axios/axiosHeader';
import Select from "react-select";
import { ErrorMessage } from '@hookform/error-message';

const useStyles = makeStyles({
    option: {
        fontSize: 15,
        "& > span": {
            marginRight: 10,
            fontSize: 18
        }
    }
});
function SeasonDropDownID({ onChange, control, errors, required, seasonData, name }) {
    const classes = useStyles();
    const [data, setdatas] = useState([]);
    const [selectedOption, setSelectedOption] = useState({ label: '', value: '' })

    var defaultid = 1;
    useEffect(() => {

        loadSeasonOptions();

    }, []);
    const loadSeasonOptions = () => {
        return instance.post("Common/GetDropDownSeason").then((res) => setdatas(res.data.res));
    };
    const handleChange = (e) => {
        //debugger;
        onChange(e);
    }
    return (
        <Fragment>

            <Controller
                control={control}
                name="season"
                render={({ onChange, value, label, name, ref }) => (
                    <Select
                        cacheOptions
                        defaultOptions
                        styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        options={data ? data : []}
                        onChange={(val) =>
                            onChange(
                                (val.value, val.label),
                                handleChange(val),
                                setSelectedOption({
                                    label: val.label,
                                    value: val.value,
                                })
                            )
                        }
                        defaultValue={{
                            label: selectedOption.label,
                            value: selectedOption.value,
                        }}
                    />
                )}
                rules={{ required: "Please Select" }}

            />

            {/* {errors.season ? <span style={{ color: "hotpink" }}>Please Select Season</span> : null} */}
            <span style={{ color: "hotpink" }}>
                <ErrorMessage errors={errors} name="season" />
            </span>



        </Fragment>
    )

}

export default React.memo(SeasonDropDownID)
