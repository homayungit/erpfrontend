import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';

function CreateCompany() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    const [checkbox, setcheckbox] = useState(true);
    const history = useHistory();


    const schema = Yup.object().shape({
        id: Yup.string(),
        companyname: Yup.string()
            .required('Company Name is required'),
        companycode: Yup.string(),
        shortname: Yup.string()
            .required('Company Short Name is required'),
        address: Yup.string()
            .required('Address Name is required'),
        issnowtexcompany: Yup.bool()

    });
    function resetForm(e) {
        e.preventDefault();
        reset();

    }
    const backToList = () => {
        history.goBack();
        reset();

    }
    function onChange(e) {
        // console.log(`checked = ${e.target.checked}`);
        setcheckbox(e.target.checked);
    }
    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
        var issnowtexcompany = 1;
        if (checkbox === false) {
            issnowtexcompany = 0;
        }
        debugger
        var fdata = { ...data, issnowtexcompany: issnowtexcompany, ...globalValue };



        await instance.post('Company/CreateUpdate', JSON.stringify(fdata))
            .then(res => (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")), reset())
            .catch(error => console.log(error))
    }

    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">

                    <div className="col-md-5">
                        <div className="form-horizontal">

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Company Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="companyname" placeholder="Enter Company Name" ref={register} />
                                    {errors.companyname && <span style={{ color: "hotpink" }}>{errors.companyname.message}</span>}

                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Company Code:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="companycode" placeholder="Enter Company Code" ref={register} />
                                </div>
                            </div>

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Short Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="shortname" placeholder="Enter Company Short Name" ref={register} />
                                    {errors.shortname && <span style={{ color: "hotpink" }}>{errors.shortname.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Address:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="address" placeholder="Enter Address" ref={register} />
                                    {errors.address && <span style={{ color: "hotpink" }}>{errors.address.message}</span>}

                                </div>
                            </div>

                            <div className="row form-group">
                                <div className="col-md-3 "></div>
                                <div className="col-md-8 ">
                                    <label>
                                        <input
                                            type="checkbox"
                                            name="issnowtexcompany"
                                            onChange={onChange}
                                            defaultChecked={checkbox}
                                            ref={register}
                                            style={{ marginRight: "10px" }}
                                        />{" "}
                                        Is Snowtex Company
                                    </label>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="row form-group">


                    <div className="col-lg-5 ">
                        <ul className="list-inline m-0 pull-right">
                            <li className="list-inline-item">
                                <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-floppy-o"></i> Save</button>
                            </li>
                            <li className="list-inline-item">
                                <button type="reset" onClick={resetForm} className="btn btn-danger" data-toggle="tooltip" data-placement="Reset" title="Reset" ><i className="fa fa-repeat"> </i> Reset</button>
                            </li>
                            <li className="list-inline-item">
                                <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                            </li>
                        </ul>

                    </div>

                </div>
            </form>
        </div>
    )
}

export default CreateCompany
