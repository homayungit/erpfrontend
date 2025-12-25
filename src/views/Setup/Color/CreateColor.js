import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useHistory } from 'react-router';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import instance from 'src/axios/axiosHeader';
import { toast } from 'react-toastify';
// import DestinationPortDropDown from 'src/reusable/DropDown/DestinationPortDropDown';
// import StyleDropDown from 'src/reusable/DropDown/StyleDropDown';


function CreateColor() {

    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };
    const globalValue = useContext(GlobalValue);

    // const [selectedDestination, setselectedDestination] = React.useState({ label: "MALAYSIA", value: "2" });

    const history = useHistory();

    // const handleDestinationPortChnage =
    //     (value) => {
    //         // debugger
    //         // var Id = value ? value.value : null;
    //         // console.log("befor if " + value);
    //         // console.log("selectedDestination " + selectedDestination);

    //         // if (Id != null) {
    //         //     console.log("after " + value);
    //         //     setselectedDestination(value);
    //         //     console.log("selectedDestination " + selectedDestination);

    //         // }
    //     }

    const schema = Yup.object().shape({
        id: Yup.string(),
        // buyer: Yup.string(),
        // style: Yup.string().required('required'),
        colorname: Yup.string()
            .required('Color Name is required'),
        colorcode: Yup.string().required('Color Code is required'),
        remarks: Yup.string(),
        active: Yup.number()

    });
    function resetForm(e) {
        e.preventDefault();
        reset();

    }
    const backToList = () => {
        history.goBack();
        reset();

    }
    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
        var fdata = { ...data, ...globalValue };

        await instance.post('Color/CreateUpdate', JSON.stringify(fdata))
            .then(res => (res.data.res === "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")), reset())
            .catch(error => console.log(error))
    }
    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">

                    <div className="col-md-5">
                        <div className="form-horizontal">
                            {/* <BuyerDropDown control={control} errors={errors} required={false} onChange={(e) => handleBuyerChnage(e)} /> */}
                            {/* <DestinationPortDropDown
                                control={control} errors={errors}
                                required={true} onChange={(e) => { handleDestinationPortChnage(e) }}
                                Value={2}
                            /> */}
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Color Code:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="colorcode" placeholder="Enter Color Name" ref={register} />
                                    {errors.colorcode && <span style={{ color: "hotpink" }}>{errors.colorcode.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Color Name:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="colorname" placeholder="Enter Color Name" ref={register} />
                                    {errors.colorname && <span style={{ color: "hotpink" }}>{errors.colorname.message}</span>}

                                </div>
                            </div>
                            <div className="row form-group" >
                                <label className="col-md-3  control-label"  >Remarks:</label>
                                <div className="col-md-8 ">
                                    <input type="text" style={inputStyle} name="remarks" placeholder="Enter Remarks" ref={register} />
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

export default CreateColor
