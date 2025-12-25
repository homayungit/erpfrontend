import React, { useContext, useEffect, useState, Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory, useParams } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import LoaderBar from 'src/reusable/LoaderBar';

function PricePerMinute() {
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
        fppm: '',
        hppm: '',
        pppm: '',
        tppm: '',
    }

    const totalSumPPM = (e) => {
        debugger
        var FPPM = 0.0;
        var HPPM = 0.0;
        var PPPM = 0.0;

        if (e.target.name === "fppm") {

            FPPM = (e.target.value === undefined || e.target.value === null || e.target.value === '') ? 0 : e.target.value;
            HPPM = (editdata.hppm === undefined || editdata.hppm === null || editdata.hppm === '') ? 0 : editdata.hppm;
            PPPM = (editdata.pppm === undefined || editdata.pppm === null || editdata.pppm === '') ? 0 : editdata.pppm;
        } if (e.target.name === "hppm") {
            FPPM = (editdata.fppm === undefined || editdata.fppm === null || editdata.fppm === '') ? 0 : editdata.fppm;
            HPPM = (e.target.value === undefined || e.target.value === null || e.target.value === '') ? 0 : e.target.value;
            PPPM = (editdata.pppm === undefined || editdata.pppm === null || editdata.pppm === '') ? 0 : editdata.pppm;
        }
        if (e.target.name === "pppm") {
            FPPM = (editdata.fppm === undefined || editdata.fppm === null || editdata.fppm === '') ? 0 : editdata.fppm;
            HPPM = (editdata.hppm === undefined || editdata.hppm === null || editdata.hppm === '') ? 0 : editdata.hppm;
            PPPM = (e.target.value === undefined || e.target.value === null || e.target.value === '') ? 0 : e.target.value;
        }
        setSumTPPM((parseFloat(FPPM) + parseFloat(HPPM) + parseFloat(PPPM)).toFixed(3))

    }

    const [editdata, seteditdata] = useState(initialValue);
    const [sumTPPM, setSumTPPM] = useState(0.0);

    useEffect(() => {
        GetByID();
    }, []);

    function onChange(e) {
        setcheckbox(e.target.checked);
    }

    const GetByID = async () => {
        const result = await instance.post(`ProductionPlanning/PricePerMinute/Get`);

        seteditdata(result.data.res);
        setSumTPPM(result.data.res.tppm)
        debugger
    };

    const schema = Yup.object().shape({

        fppm: Yup.string()
            .required('FPPM is required'),
        hppm: Yup.string()
            .required('HPPM is required'),
        pppm: Yup.string()
            .required('PPPM is required'),
        tppm: Yup.string()
    });
    const { register, handleSubmit, errors, reset } = useForm({
        resolver: yupResolver(schema)
    });
    const onInputChange = e => {

        totalSumPPM(e);
        seteditdata({ ...editdata, [e.target.name]: e.target.value, ['tppm']: sumTPPM });
    };
    const onSubmit = async (data) => {
        debugger
        var fdata = { ...editdata, ...globalValue };

        await instance.post('ProductionPlanning/PricePerMinute/CreateUpdate', JSON.stringify(fdata))
            .then((res) => {

                var resl = res.data.res;
                if (resl > 0) {
                    toast.success("Successfully updated!!!")
                }
            })
            .catch(error => console.log(error))
    }

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };


    return (
        <Fragment>
            <ToastLoad />
            {editdata.id > 0
                ? (
                    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
                        <div className="row ">
                            <input type="hidden" name="id" value={editdata.id} onChange={onInputChange} ref={register} />

                            <div className="col-md-5">
                                <div className="form-horizontal">

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >F. PPM:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="fppm" defaultValue={editdata.fppm} onChange={onInputChange} placeholder="Enter the FPPM" ref={register} />
                                            {errors.fppm && <span style={{ color: "hotpink" }}>{errors.fppm.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >H. PPM:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="hppm" defaultValue={editdata.hppm} onChange={onInputChange} placeholder="Enter the HPPM" ref={register} />
                                            {errors.hppm && <span style={{ color: "hotpink" }}>{errors.hppm.message}</span>}
                                        </div>
                                    </div>

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >P. PPM:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="pppm" defaultValue={editdata.pppm} onChange={onInputChange} placeholder="Enter the PPPM" ref={register} />
                                            {errors.pppm && <span style={{ color: "hotpink" }}>{errors.pppm.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label "  >T. PPM:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} disabled name="tppm" value={sumTPPM} placeholder="Enter the TPPM" ref={register} />
                                            {errors.tppm && <span style={{ color: "hotpink" }}>{errors.tppm.message}</span>}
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
        </Fragment>
    )
}

export default PricePerMinute
