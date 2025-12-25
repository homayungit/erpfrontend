import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import jwt_decode from "jwt-decode";

function MaterialEdit() {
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

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const globalValue = useContext(GlobalValue);

  const [MaterialTypeOption, setMaterialTypeOption] = useState([]);
  const [selectedMaterialType, setSelectedMaterialType] = useState({
    label: "",
    value: "",
  });
  const [MaterialName, setMaterialName] = useState();
  const [MaterialShortName, setMaterialShortName] = useState();
  const [Remarks, setRemarks] = useState();

  useEffect(() => {
    GetByID();
    loadMaterialType();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(
      `fabriclibrary/get_str_lib_material_by_id/${
        encodeURIComponent(Id)}`
    );

    setSelectedMaterialType({
      label: result.data.res.materialtype,
      value: result.data.res.materialtypeid,
    });
    setMaterialName(result.data.res.materialname);
    setMaterialShortName(result.data.res.shortname);
    setRemarks(result.data.res.remarks);
  };

  const loadMaterialType = () => {
    return instance.post(`fabriclibrary/get_materialType`).then((res) => {
      setMaterialTypeOption(res.data.res);
    });
  };

  const resetForm = (e) => {
    //setTransportCompanyOption([]);
    setSelectedMaterialType({ label: "", value: "" });
    setMaterialName("");
    setMaterialShortName("");
    setRemarks("");
  };

  const postAllData = () => {
    //debugger

    const masterData = {};

    masterData.id = Id;
    masterData.materialtypeid = selectedMaterialType.value;
    masterData.materialname = MaterialName;
    masterData.shortname = MaterialShortName;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = Remarks;

    const master = { ...masterData, ...globalValue };

    if (
      masterData.materialtypeid &&
      masterData.materialname &&
      masterData.shortname
    ) {
      instance
        .post("fabriclibrary/AddUpdateMaterial", JSON.stringify(master))
        .then((res) => {
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("SuccessFully Updated");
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
                Material Type:
              </label>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={MaterialTypeOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedMaterialType({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedMaterialType.value,
                        label: selectedMaterialType.label,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">Name:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  style={inputStyle}
                  name="LicenseNo"
                  id="LicenseNo"
                  //min="0"
                  //step="1"
                  value={MaterialName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setMaterialName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Short Name:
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
                  value={MaterialShortName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setMaterialShortName(e.target.value);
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
                <i className="fa fa-floppy-o"></i> Update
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
export default MaterialEdit;
