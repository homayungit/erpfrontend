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

const EditCutBundlePart = props => {


    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { Id } = useParams();

    var initialValue = {
        id: '',
        partName: '',
        rmarks: ''
    }


    const [editdata, seteditdata] = useState(initialValue);

    useEffect(() => {
        debugger
        GetByID();
    }, []);



    const GetByID = async () => {

        debugger
        const result = await instance.post(`CutBundlePart/GetByID/${
            encodeURIComponent(Id)}`);

        seteditdata(result.data.res);

    };

    const schema = Yup.object().shape({

        PartName: Yup.string()
            .required('Part Name is required'),
        Remarks: Yup.string()
    });

    const { register, handleSubmit, errors, reset } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = async (data) => {
        var finaldata = { ...data, ...globalValue };
        await instance.post('CutBundlePart/CreateUpdate', JSON.stringify(finaldata))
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
                                        <label className="col-md-3  control-label required"  >Part Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="PartName" defaultValue={editdata.partName} placeholder="Enter Part Name" ref={register} />
                                            {errors.PartName && <span style={{ color: "hotpink" }}>{errors.PartName.message}</span>}

                                        </div>
                                    </div>                                    

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Remarks:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="Remarks" defaultValue={editdata.remarks || ""} placeholder="Enter Remarks" ref={register} />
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

export default EditCutBundlePart;
