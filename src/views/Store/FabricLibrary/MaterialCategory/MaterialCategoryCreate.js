import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import jwt_decode from "jwt-decode";

function MaterialCategoryCreate() {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    //licenseno: Yup.string().required("License No is required"),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  const globalValue = useContext(GlobalValue);

  const [CategoryName, setCategoryName] = useState();
  const [CategoryShortName, setCategoryShortName] = useState();
  const [Remarks, setRemarks] = useState();

  const resetForm = (e) => {
    setCategoryName("");
    setCategoryShortName("");
    setRemarks("");
  };

  const postAllData = () => {
    //debugger
    const masterData = {};

    masterData.id = 0;
    masterData.categoryname = CategoryName;
    masterData.categoryshortname = CategoryShortName;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = Remarks;

    const master = { ...masterData, ...globalValue };

    if (masterData.categoryname && masterData.categoryshortname) {
      instance
        .post("fabriclibrary/AddUpdateCategory", JSON.stringify(master))
        .then((res) => {
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("SuccessFully Saved");
          setTimeout(function () {
            resetForm();
            backToList();
          }, 1000);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  return (
    <>
      <ToastLoad />

      <div className="row ">
        <div className="col-md-5">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Category Name:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="LicenseNo"
                  id="LicenseNo"
                  //min="0"
                  //step="1"
                  value={CategoryName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setCategoryName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Category Short Name:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="LicenseNo"
                  id="LicenseNo"
                  //min="0"
                  //step="1"
                  value={CategoryShortName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setCategoryShortName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">Remarks:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="Remarks"
                  id="Remarks"
                  //min="0"
                  //step="1"
                  value={Remarks}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setRemarks(e.target.value);
                  }}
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
                onClick={postAllData}
                className="btn btn-primary"
                data-toggle="tooltip"
                data-placement="top"
                title="Save"
                style={{ borderRadius: "4px" }}
              >
                <i className="fa fa-floppy-o"></i> Save
              </button>
            </li>
            <li className="list-inline-item">
              <button
                style={{ borderRadius: "4px" }}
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
                style={{ borderRadius: "4px" }}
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
    </>
  );
}
export default MaterialCategoryCreate;
