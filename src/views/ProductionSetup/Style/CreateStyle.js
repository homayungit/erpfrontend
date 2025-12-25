import React, { useContext, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import instance from '../../../axios/axiosHeader';
import 'moment';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import ToastLoad from 'src/reusable/ToastLoad';
import GlobalValue from 'src/GlobalValue';
import AsyncSelect from 'react-select/async';




function CreateStyle() {
    const globalValue = useContext(GlobalValue);

    //console.log(globalValue);
    const history = useHistory();


    const schema = Yup.object().shape({
        id: Yup.string(),
        fullname: Yup.string()
            .required('Style Name is required'),       
        buyerid: Yup.object().shape({
            id: Yup.string().required('Please Select')
        }),
        
    });
    function resetForm(e) {
        e.preventDefault();
        reset({
            buyerid: {
                id: '',
                buyername: ''
            }           
        });

    }
    const backToList = () => {
        history.goBack();
        reset();

    }

    ///-----Dropdown Load
    const [selectedBuyerId, setSelectedBuyerId] = useState(null);

    const loadBuyerNameOptions = () => {
        return instance.post("Common/GetDropDownBuyerName").then(res => res.data.res);
    }

    // handle selection
    const handleChangeBuyerName = value => {
        setSelectedBuyerId(value);
    }


    ///-----Dropdown

    const { register, handleSubmit, errors, control, reset } = useForm({
        mode: 'onTouched',
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
    });

    const onSubmit = async (data) => {
        var usertype = data.buyerid.id;
      
       
        var fdata = { ...finaldata, buyerid: usertype, ...globalValue }

        await instance.post('UserInfos/CreateUpdate', JSON.stringify(fdata))
            .then(res => (res.data.res == "Duplicate found" ? toast.success(res.data.res) : toast.success("Saved")), reset())
            .catch(error => console.log(error))
    }
    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem", borderRadius: "0.25rem" };



    return (
        <div>
            <ToastLoad />
            <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                <div className="row ">

                    <div className="col-md-5">
                        <div className="form-horizontal">
                            <div className="row form-group" >
                                <label className="col-md-3  control-label required"  >Buyer :</label>
                                <div className="col-md-8 ">
                                    <Controller
                                        control={control}
                                        name="BuyerId"

                                        as={
                                            <AsyncSelect
                                                cacheOptions
                                                defaultOptions
                                                value={selectedBuyerId}
                                                getOptionLabel={e => e.buyername}
                                                getOptionValue={e => e.id}
                                                loadOptions={loadBuyerNameOptions}
                                                //onInputChange={handleInputChange}
                                                onChange={handleChangeBuyerName}
                                            />
                                        }
                                    />
                                    {errors.buyerid && <span style={{ color: "hotpink" }}>{errors.buyerid.id.message}</span>}

                                </div>
                            </div>
                         <div className="row form-group" >
                            <label className="col-md-3  control-label required"  >Style Name:</label>
                            <div className="col-md-8 ">
                                <input type="text" style={inputStyle} name="stylename" placeholder="Enter Style Name" ref={register} />
                                {errors.stylename && <span style={{ color: "hotpink" }}>{errors.stylename.message}</span>}

                            </div>
                        </div>
                          

                        </div>

                    </div>    
                </div>

                <div className="row form-group">


                    <div className="col-lg-10 offset-sm-8">
                        <ul className="list-inline m-0">
                            <li className="list-inline-item">
                                <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-plus"></i> Save</button>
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

export default CreateStyle;
