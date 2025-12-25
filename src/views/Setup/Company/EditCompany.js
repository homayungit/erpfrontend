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

function EditCompany() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const [checkbox, setcheckbox] = useState(true);
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();

    var initialValue = {
        id: '',
        companyname: '',
        companycode: '',
        shortname: '',
        address: '',
        issnowtexcompany: ''
    }


    const [editdata, seteditdata] = useState(initialValue);

    useEffect(() => {
        GetByID();
    }, []);

    function onChange(e) {
        // console.log(`checked = ${e.target.checked}`);
        setcheckbox(e.target.checked);
    }

    const GetByID = async () => {


        const result = await instance.post(`Company/GetByID/${
            encodeURIComponent(Id)}`);

        seteditdata(result.data.res);

    };
    const schema = Yup.object().shape({

        companyname: Yup.string()
            .required('Company Name is required'),
        shortname: Yup.string()
            .required('Company Short Name is required'),
        companycode: Yup.string(),
        address: Yup.string()
            .required('Address Name is required')
    });
    const { register, handleSubmit, errors, reset } = useForm({
        resolver: yupResolver(schema)
    });
    const onInputChange = e => {
        seteditdata({ ...editdata, [e.target.name]: e.target.value });

    };
    const onSubmit = async (data) => {
        var issnowtexcompany = 1;
        if (checkbox == false) {
            issnowtexcompany = 0;
        }
        debugger
        var fdata = { ...data, issnowtexcompany: issnowtexcompany, ...globalValue };
        //console.log(fdata);
        await instance.post('Company/CreateUpdate', JSON.stringify(fdata))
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
                            <input type="hidden" name="id" value={editdata.id} onChange={onInputChange} ref={register} />

                            <div className="col-md-5">
                                <div className="form-horizontal">

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Company Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="companyname" value={editdata.companyname} onChange={onInputChange} placeholder="Enter Company Name" ref={register} />
                                            {errors.companyname && <span style={{ color: "hotpink" }}>{errors.companyname.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Company Code:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="companycode" value={editdata.companycode} onChange={onInputChange} placeholder="Enter Company Code" ref={register} />
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Short Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="shortname" value={editdata.shortname} onChange={onInputChange} placeholder="Enter Company Short Name" ref={register} />
                                            {errors.shortname && <span style={{ color: "hotpink" }}>{errors.shortname.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Address:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="address" value={editdata.address} onChange={onInputChange} placeholder="Enter Address" ref={register} />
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
                                                    defaultChecked={editdata.issnowtexcompany == 1 ? true : false}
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

export default EditCompany
