import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import { useHistory, useParams } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';

const EditColor = props => {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();

    var initialValue = {
        id: '',
        colorname: '',
        colorcode: '',
        remarks: '',
        active: ''
    }


    const [editdata, seteditdata] = useState(initialValue);

    useEffect(() => {
        GetByID();
    }, []);



    const GetByID = async () => {


        const result = await instance.post(`Color/GetByID/${encodeURIComponent(Id)}`);

        seteditdata(result.data.res);

    };
    const schema = Yup.object().shape({

        colorname: Yup.string()
            .required('Color Name is required'),
        colorcode: Yup.string().required('Color Code is required'),
        remarks: Yup.string()
    });
    const { register, handleSubmit, errors, reset } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        var finaldata = { ...data, ...globalValue };
        await instance.post('Color/CreateUpdate', JSON.stringify(finaldata))
            .then(res => history.goBack())
            .catch(error => console.log(error))
            .finally(reset());
    }

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };


    return (
        <div>
            {editdata.id > 0
                ? (
                    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                        <div className="row ">
                            <input type="hidden" name="id" defaultValue={editdata.id} ref={register} />

                            <div className="col-md-5">
                                <div className="form-horizontal">

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Color Code:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="colorcode" defaultValue={editdata.colorcode} placeholder="Enter Color Code" ref={register} />
                                            {errors.colorcode && <span style={{ color: "hotpink" }}>{errors.colorcode.message}</span>}

                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Color Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="colorname" defaultValue={editdata.colorname} placeholder="Enter Color Name" ref={register} />
                                            {errors.colorname && <span style={{ color: "hotpink" }}>{errors.colorname.message}</span>}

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

export default EditColor;
