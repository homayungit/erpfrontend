import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import AsyncSelect from "react-select/async";
import { Checkbox } from "antd";

function CreateSize() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const loadSizeGroupOptions = () => {
    return instance
      .post("Common/GetDropDownSizeGroup")
      .then((res) => res.data.res);
  };

  const history = useHistory();
  const [checkbox, setcheckbox] = useState();

  const schema = Yup.object().shape({
    id: Yup.string(),
    sizename: Yup.string().required("Size Name is required"),
    remarks: Yup.string(),
    sizegroupid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    iscommon: Yup.bool(),
  });
  function resetForm(e) {
    e.preventDefault();
    reset({
      sizegroupid: {
        value: "",
      },
    });
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [editdata, seteditdata] = useState();

  function onChange(e) {
    console.log(`checked = ${e.target.checked}`);
    setcheckbox(e.target.checked);
  }

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
    console.log(editdata);
  };
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
    //console.log(checkbox);
    var iscommon = 0;
    if (checkbox == true) {
      iscommon = 1;
    }
    console.log(data);
    var dataSubmit = {
      ...data,
      iscommon: iscommon,
      sizegroupid: data.sizegroupid.value,
    };
    var fdata = { ...dataSubmit, ...globalValue };
    //console.log(fdata);

    await instance
      .post("Size/CreateUpdate", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
        reset({
          sizegroupid: {
            value: "",
          },
        })
      )
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-5">
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Size Group:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="sizegroupid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        //value={selectedUserType}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        loadOptions={loadSizeGroupOptions}
                      //onInputChange={handleInputChange}
                      //onChange={handleChangeUserType}
                      />
                    }
                  />
                  {errors.sizegroupid && (
                    <span style={{ color: "hotpink" }}>
                      {errors.sizegroupid.value.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Size Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="sizename"
                    placeholder="Enter Size Name"
                    onChange={onInputChange}
                    ref={register}
                  />
                  {errors.sizename && (
                    <span style={{ color: "hotpink" }}>
                      {errors.sizename.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label">Set Name:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Set Name"
                    onChange={onInputChange}
                    ref={register}
                  />
                </div>
              </div>
              <div className="row form-group">
                <div className="col-md-3 "></div>
                <div className="col-md-8 ">
                  <label>
                    <input
                      type="checkbox"
                      name="iscommon"
                      onChange={onChange}
                      ref={register}
                      style={{ marginRight: "10px" }}
                    />
                    IsCommon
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
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> Save
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="button"
                  onClick={backToList}
                  className="btn btn-info"
                  data-toggle="tooltip"
                  data-placement="Back"
                  title="Close"
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CreateSize;
