import React, { createFactory, useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import BuyerDropDown from 'src/reusable/DropDown/BuyerDropDown';
function CreateUnit() {
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    
    const history = useHistory();


    const schema = Yup.object().shape({
        id: Yup.string(),
        unitname: Yup.string()
            .required('Unit Name is required'),
            remarks: Yup.string()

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
       unitname: '',
        remarks: ''
       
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
        debugger;
        var fdata = { ...data, ...globalValue };

        

        // await instance.post('Unit/CreateUpdate', JSON.stringify(fdata))
        //     .then(res => (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")), reset())
        //     .catch(error => console.log(error))
    }
    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">
<BuyerDropDown  control={control}
errors={errors}
required={true}
/>
                    <div className="col-md-5">
                        <div className="form-horizontal">

                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Unit Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="unitname" placeholder="Enter Unit Name" onChange={onInputChange} ref={register} />
                                    {errors.unitname && <span style={{ color: "hotpink" }}>{errors.unitname.message}</span>}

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

export default CreateUnit
