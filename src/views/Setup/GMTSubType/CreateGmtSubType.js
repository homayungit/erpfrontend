import React, { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import AsyncSelect from "react-select/async";

function CreateGmtSubType() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    gmtsubtypename: Yup.string().required("Gmt Sub Type Name is required"),
    gmttypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    remarks: Yup.string(),
  });
  function resetForm(e) {
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const loadGmtType = () => {
    return instance
      .post("GMTType/GetDropDownGmtType")
      .then((res) => res.data.res);
  };

  const onSubmit = async (data) => {
    debugger;

    var dataSubmit = {
      ...data,
      gmttypeid: parseInt(data.gmttypeid.value),
    };
    var fdata = { ...dataSubmit, ...globalValue };

    //console.log(fdata);

    await instance
      .post("GMTType/CreateUpdateGmtSubType", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),
        reset()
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
                  Gmt Type Name:
                </label>
                <div className="col-md-8 ">
                  <Controller
                    control={control}
                    name="gmttypeid"
                    as={
                      <AsyncSelect
                        cacheOptions
                        defaultOptions
                        //value={selectedUserType}
                        getOptionLabel={(e) => e.label}
                        getOptionValue={(e) => e.value}
                        loadOptions={loadGmtType}
                        //onInputChange={handleInputChange}
                        //onChange={handleChangeUserType}
                      />
                    }
                  />
                  {errors.gmttypeid && (
                    <span style={{ color: "hotpink" }}>
                      {errors.gmttypeid.value.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Gmt Sub Type Name:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="gmtsubtypename"
                    placeholder="Enter Gmt Sub Type Name"
                    ref={register}
                  />
                  {errors.gmtsubtypename && (
                    <span style={{ color: "hotpink" }}>
                      {errors.gmtsubtypename.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">Remarks:</label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Remarks"
                    ref={register}
                  />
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

export default CreateGmtSubType;
