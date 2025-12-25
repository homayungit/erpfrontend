import React from 'react'
import { Fragment } from 'react';
import ReactDatePicker from 'react-datepicker'
import { Controller } from "react-hook-form";
function DatePicker({ onChange, control, errors, required, name }) {
    console.log(control,"/",errors,"/",name,"/",required);
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };
    return (
        <Fragment>
            <Controller
                name={name}
                control={control}
                
                render={({ onChange, value }) => (
                    <ReactDatePicker
                        selected={value}
                        onChange={onChange}
                        style={inputStyle}
                        dateFormat="dd/MM/yyyy"
                    />
                )}
                control={control}
                rules={{ required }}
            />
            {errors.name ? <span style={{ color: "hotpink" }}>Please Select Date</span> : null}
        </Fragment>
    )
}

export default React.memo(DatePicker)
