import React, { useContext, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import Select from "react-select";

import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import { useHistory, useParams } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';

const EditFloor = props => {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();

    var initialValue = {
        id: '',
        floorname: '',
        floornamealias1: '',
        floornamealias2: '',
        floornamealias3: '',
        remarks: '',
        active: ''
    }


    const [editdata, seteditdata] = useState(initialValue);
    const [companyOptions, setCompanyOptions] = useState([]);
    const [selectedCompany, setSelecteCompany] = useState({
        label: "",
        value: "",
    });

    useEffect(() => {
        GetByID();
        loadCompany();
    }, []);


    const loadCompany = () => {
        return instance
            .post("Common/GetDropDownCompany")
            .then((res) => setCompanyOptions(res.data.res));
    };


    const GetByID = async () => {

        const result = await instance.post(`Floor/GetByID/${encodeURIComponent(Id)}`);
        var val = result.data.res;
        console.log(val);
        seteditdata(val);
        setSelecteCompany({
            label: val.companyName,
            value: val.companyId,
        });

    };
    const schema = Yup.object().shape({

        floorname: Yup.string()
            .required('Floor Name is required'),
        remarks: Yup.string()
    });
    const { register, control, handleSubmit, errors, reset } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        if (selectedCompany.label) {
            var finaldata = {
                companyId: selectedCompany.value,
                ...data, ...globalValue
            };
            await instance.post('Floor/CreateUpdate', JSON.stringify(finaldata))
                .then(res => history.goBack())
                .catch(error => console.log(error))
                .finally(reset());
        } else {
            toast.error("Select Required Fields");
        }
    }

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };


    return (
        <div>
            <ToastLoad />
            {editdata.id > 0
                ? (
                    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                        <div className="row ">
                            <input type="hidden" name="id" defaultValue={editdata.id} ref={register} />

                            <div className="col-md-5">
                                <div className="form-horizontal">

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Company:</label>
                                        <div className="col-md-8 ">
                                            <Controller
                                                control={control}
                                                name="styleId"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            menu: (provided) => ({
                                                                ...provided,
                                                                zIndex: 9999,
                                                            }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={companyOptions ? companyOptions : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setSelecteCompany({
                                                                    label: val.label,
                                                                    value: val.value,
                                                                }),
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedCompany.label,
                                                            value: selectedCompany.value,
                                                        }}
                                                    />
                                                )}
                                                rules={{ required: "Please Select" }}
                                            />

                                        </div>
                                    </div>


                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Floor Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="floorname" defaultValue={editdata.floorname} placeholder="Enter Floor Name" ref={register} />
                                            {errors.floorname && <span style={{ color: "hotpink" }}>{errors.floorname.message}</span>}

                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Floor Name Alias 1:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="floornamealias1" defaultValue={editdata.floornamealias1} placeholder="Enter Floor Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Floor Name Alias 2:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="floornamealias2" defaultValue={editdata.floornamealias2} placeholder="Enter Floor Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Floor Name Alias 3:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="floornamealias3" defaultValue={editdata.floornamealias3} placeholder="Enter Floor Name" ref={register} />
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Remarks:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="remarks" defaultValue={editdata.remarks || ""} placeholder="Enter Remarks" ref={register} />
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="row form-group ">


                            <div className="col-lg-5">
                                <ul className="list-inline m-0  pull-right">
                                    <li className="list-inline-item">
                                        <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Update</button>
                                    </li>
                                    <li className="list-inline-item">
                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                    </li>
                                </ul>

                            </div>

                        </div>
                    </form>) : (
                    <LoaderBar />
                )}
        </div>

    )
}

export default EditFloor;
