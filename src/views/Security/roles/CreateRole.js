import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import ToastLoad from 'src/reusable/ToastLoad';

function CreateRole() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    
    const history = useHistory();


    const schema = Yup.object().shape({
        id: Yup.string(),
        rolename: Yup.string()
            .required('Role Name is required'),
        remarks: Yup.string(),
        serialno:Yup.string()

    });
    function resetForm(e) {
        e.preventDefault();
        reset();

    }
    const backToList = () => {
        history.goBack();
        reset();

    }
    var initialValue = {
        id: '',
        rolename: '',
        remarks: '',
        serialno:''
       
    }
    const [editdata, seteditdata] = useState(initialValue);



    const onInputChange = e => {
        seteditdata({ ...editdata, [e.target.name]: e.target.value });
        console.log(editdata);
    };
    const { register,control, handleSubmit, errors, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {

        var fdata = { ...data, ...globalValue };


        await instance.post('Role/CreateUpdate', JSON.stringify(fdata))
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
                            <label className="col-md-3  control-label"  >Role Name:</label>
                            <div className="col-md-8 ">
                                <input type="text" style={inputStyle} name="rolename" placeholder="Enter Role Name" onChange={onInputChange} ref={register} />
                                {errors.rolename && <span style={{ color: "hotpink" }}>{errors.rolename.message}</span>}

                            </div>
                        </div>
                        <div className="row form-group" >
                            <label className="col-md-3  control-label"  >Serial No:</label>
                            <div className="col-md-8 ">
                                <input type="text" style={inputStyle} name="serialno" placeholder="Enter Serial No" onChange={onInputChange}  ref={register}/>
                            </div>
                        </div>
                        <div className="row form-group" >
                            <label className="col-md-3  control-label"  >Remarks:</label>
                            <div className="col-md-8 ">
                                <input type="text" style={inputStyle} name="remarks" placeholder="Enter Remarks" onChange={onInputChange}  ref={register}/>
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

export default CreateRole
