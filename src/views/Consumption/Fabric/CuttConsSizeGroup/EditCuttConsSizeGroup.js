import React, { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams, useLocation } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

function EditCuttConsSizeGroup() {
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
  const { id } = useParams();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  // Get data from route state or fetch from API
  const rowData = location.state?.rowData;

  const schema = Yup.object().shape({
    id: Yup.number().required(),
    sizeGroupName: Yup.string()
      .required("Size Group Name is required")
      .min(2, "Size Group Name must be at least 2 characters")
      .max(200, "Size Group Name cannot exceed 200 characters"),
    active: Yup.number().required("Status is required"),
  });

  const { register, handleSubmit, errors, reset, setValue } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  useEffect(() => {
    // Load data for editing
    if (rowData) {
      // Data passed from list component
      const formData = {
        id: rowData.id,
        sizeGroupName: rowData.sizeGroupName,
        active: rowData.active
      };
      reset(formData);
      setLoading(false);
    } else {
      // Fetch data from API using id parameter
      instance
        .post(`CuttConsSizeGroup/GetByID/${id}`)
        .then((res) => {
          const data = res.data.res;
          const formData = {
            id: data.id,
            sizeGroupName: data.sizeGroupName,
            active: data.active
          };
          reset(formData);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching size group:", err);
          toast.error("Failed to fetch size group data");
          setLoading(false);
          backToList();
        });
    }
  }, [id, rowData, reset]);

  function resetForm(e) {
    e.preventDefault();
    if (rowData) {
      const formData = {
        id: rowData.id,
        sizeGroupName: rowData.sizeGroupName,
        active: rowData.active
      };
      reset(formData);
    }
  }

  const backToList = () => {
    history.goBack();
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      const formData = { ...data, ...globalValue };

      const response = await instance.post(
        "CuttConsSizeGroup/CreateUpdate",
        JSON.stringify(formData)
      );

      console.log("Update Response:", response.data.res);
      if (response.data.res && response.data.res !== "Duplicate found") {
        toast.success("Size Group updated successfully!");
        setTimeout(() => backToList(), 1200);
      } else if (response.data.res === "Duplicate found") {
        toast.warning("Size Group Name already exists!");
        setIsSubmitting(false);
      } else {
        toast.error("Failed to update Size Group");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("Error updating size group:", error);
      toast.error("Failed to update Size Group");
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12 text-center" style={{ padding: "50px" }}>
            <i className="fa fa-spinner fa-spin fa-3x"></i>
            <p className="mt-3">Loading size group data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <ToastLoad />
      
      {/* Header */}
      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-header" style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
              <h5 className="card-title mb-0">
                <i className="fa fa-edit mr-2"></i>
                Edit Size Group #{id}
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
                {/* Hidden ID field */}
                <input
                  type="hidden"
                  name="id"
                  ref={register}
                />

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

                {/* Current Data Display */}
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <div className="alert alert-light">
                      <h6><i className="fa fa-info-circle mr-2"></i>Current Information:</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <small className="text-muted">Created By:</small>
                          <div>{rowData?.createdBy || "Unknown"}</div>
                        </div>
                        <div className="col-md-6">
                          <small className="text-muted">Created Date:</small>
                          <div>{rowData?.createdDate ? new Date(rowData.createdDate).toLocaleString() : "Unknown"}</div>
                        </div>
                      </div>
                      {rowData?.updatedBy && (
                        <div className="row mt-2">
                          <div className="col-md-6">
                            <small className="text-muted">Last Updated By:</small>
                            <div>{rowData.updatedBy}</div>
                          </div>
                          <div className="col-md-6">
                            <small className="text-muted">Last Updated Date:</small>
                            <div>{new Date(rowData.updatedDate).toLocaleString()}</div>
                          </div>
                        </div>
                      )}
                    </div>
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
                              Updating...
                            </>
                          ) : (
                            <>
                              <i className="fa fa-save mr-1"></i>
                              Update Size Group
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
              <div className="alert alert-warning mb-0">
                <h6><i className="fa fa-exclamation-triangle mr-2"></i>Important Notes:</h6>
                <ul className="mb-0">
                  <li>Changing the size group name will affect all related records</li>
                  <li>Deactivating this size group will hide it from selection lists</li>
                  <li>Ensure no active processes are using this size group before deactivating</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditCuttConsSizeGroup;