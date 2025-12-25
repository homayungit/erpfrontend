import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function CreateCuttConsSizeGroup() {
  const inputStyle = {
    width: "100%",
    height: "38px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    padding: "0.375rem 0.75rem",
    fontSize: "14px",
  };

  const labelStyle = {
    fontWeight: "600",
    marginBottom: "5px",
    color: "#495057",
  };

  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const schema = Yup.object().shape({
    sizeGroupName: Yup.string()
      .required("Size Group Name is required")
      .min(2, "Size Group Name must be at least 2 characters")
      .max(200, "Size Group Name cannot exceed 200 characters"),
    active: Yup.number().required("Status is required"),
  });

  const { register, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    defaultValues: {
      sizeGroupName: "",
      active: 1,
    }
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
  }

  const backToList = () => {
    history.goBack();
    reset();
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      const formData = { ...data, ...globalValue };

      const response = await instance.post(
        "CuttConsSizeGroup/CreateUpdate",
        JSON.stringify(formData)
      );

      console.log("Create Response:", response.data.res);
      if (response.data.res && response.data.res !== "Duplicate found") {
        toast.success("Size Group created successfully!");
        setTimeout(() => backToList(), 1200);
      } else if (response.data.res === "Duplicate found") {
        toast.warning("Size Group Name already exists!");
        setIsSubmitting(false);
      } else {
        toast.error("Failed to create Size Group");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Error creating size group:", error);
      toast.error("Failed to create Size Group");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-fluid">
      <ToastLoad />
      
      {/* Header */}
      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-header" style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
              <h5 className="card-title mb-0">
                <i className="fa fa-plus-circle mr-2"></i>
                Create New Size Group
              </h5>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="row">
        <div className="col-md-8 offset-md-2">
          <div className="card">
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  {/* Size Group Name */}
                  <div className="col-md-12 mb-3">
                    <label style={labelStyle}>
                      Size Group Name <span style={{ color: "#dc3545" }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="sizeGroupName"
                      ref={register}
                      style={inputStyle}
                      placeholder="Enter size group name..."
                      className={errors.sizeGroupName ? "form-control is-invalid" : "form-control"}
                    />
                    {errors.sizeGroupName && (
                      <div className="invalid-feedback d-block">
                        {errors.sizeGroupName.message}
                      </div>
                    )}
                  </div>

                  {/* Status */}
                  <div className="col-md-6 mb-3">
                    <label style={labelStyle}>
                      Status <span style={{ color: "#dc3545" }}>*</span>
                    </label>
                    <select
                      name="active"
                      ref={register}
                      style={inputStyle}
                      className={errors.active ? "form-control is-invalid" : "form-control"}
                    >
                      <option value={1}>Active</option>
                      <option value={0}>Inactive</option>
                    </select>
                    {errors.active && (
                      <div className="invalid-feedback d-block">
                        {errors.active.message}
                      </div>
                    )}
                  </div>
                </div>

                {/* Form Actions */}
                <div className="row mt-4">
                  <div className="col-md-12">
                    <div className="d-flex justify-content-between">
                      <div>
                        <button
                          type="button"
                          className="btn btn-secondary mr-2"
                          onClick={backToList}
                          disabled={isSubmitting}
                        >
                          <i className="fa fa-arrow-left mr-1"></i>
                          Back to List
                        </button>
                      </div>
                      <div>
                        <button
                          type="button"
                          className="btn btn-warning mr-2"
                          onClick={resetForm}
                          disabled={isSubmitting}
                        >
                          <i className="fa fa-refresh mr-1"></i>
                          Reset
                        </button>
                        <button
                          type="submit"
                          className="btn btn-success"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <i className="fa fa-spinner fa-spin mr-1"></i>
                              Creating...
                            </>
                          ) : (
                            <>
                              <i className="fa fa-save mr-1"></i>
                              Create Size Group
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Help Text */}
      <div className="row mt-3">
        <div className="col-md-8 offset-md-2">
          <div className="card">
            <div className="card-body">
              <div className="alert alert-info mb-0">
                <h6><i className="fa fa-info-circle mr-2"></i>Guidelines:</h6>
                <ul className="mb-0">
                  <li>Size Group Name must be unique and between 2-200 characters</li>  
                  <li>Status determines whether the size group is active or inactive</li>
                  <li>Active size groups will be available for selection in other modules</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateCuttConsSizeGroup;