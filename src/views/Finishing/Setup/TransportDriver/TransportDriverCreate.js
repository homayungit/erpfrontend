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

function TransportDriverCreate() {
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

  const [transportCompanyOption, setTransportCompanyOption] = useState([]);
  const [selectedTransportCompany, setSelectedtransportCompany] = useState({
    label: "",
    value: "",
  });

  const [licenseOption, setLicenseOption] = useState([]);
  const [selectedLicense, setSelectedLicense] = useState({
    label: "",
    value: "",
  });
  const [DriverName, setDriverName] = useState();
  const [ContactNo, setContactNo] = useState();
  const [Address, setAddress] = useState();
  const [Remarks, setRemarks] = useState();
  const [license, setLicense] = useState();
  useEffect(() => {
    loadTransportCompany();
  }, []);

  const loadTransportCompany = () => {
    return instance
      .post(`TransportCoverVanDriver/get_transport_company`)
      .then((res) => setTransportCompanyOption(res.data.res));
  };

  const loadLicense = (value) => {
    return instance
      .post(`TransportCoverVanDriver/get_transport_company_license/${
        encodeURIComponent(value)}`)
      .then((res) => setLicenseOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedtransportCompany({ label: "", value: "" });
    setLicenseOption([]);
    setSelectedLicense({ label: "", value: "" });
    setLicense("");
    setDriverName("");
    setContactNo("");
    setAddress("");
    setRemarks("");
  };

  const postAllData = () => {
    //debugger

    const masterData = {};

    masterData.id = 0;
    masterData.transportcompanyid = selectedTransportCompany.value;
    masterData.coverVanId = selectedLicense.value;
    masterData.licenseno = license;
    masterData.drivername = DriverName;
    masterData.contactno = ContactNo;
    masterData.address=Address;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = Remarks;

    const master = { ...masterData, ...globalValue };

    if (masterData.transportcompanyid && masterData.coverVanId && masterData.licenseno && masterData.drivername && masterData.contactno) {
      instance
        .post(
          "TransportCoverVanDriver/AddUpdateDriver",
          JSON.stringify(master)
        )
        .then(
          (res) =>
            res.data.res == "Duplicate found"
              ? toast.success(res.data.res)
              : toast.success("Saved"),
          resetForm()
        )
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
                Transport Company:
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
                      options={transportCompanyOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedtransportCompany({
                          label: e.label,
                          value: e.value,
                        });
                        
                        setLicenseOption([]);
                        setSelectedLicense({ label: "", value: "" });
                        loadLicense(e.value);

                      }}
                      value={{
                        value: selectedTransportCompany.value,
                        label: selectedTransportCompany.label,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
              Cover Van No:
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
                      options={licenseOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedLicense({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedLicense.value,
                        label: selectedLicense.label,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Driver Name:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter Cover Van No"
                  style={inputStyle}
                  name="DriverName"
                  id="DriverName"
                  //min="0"
                  //step="1"
                  value={DriverName}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setDriverName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">License No:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter License"
                  style={inputStyle}
                  name="license"
                  id="license"
                  //min="0"
                  //step="1"
                  value={license}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setLicense(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Contact No:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter Contact No"
                  style={inputStyle}
                  name="ContactNo"
                  id="ContactNo"
                  //min="0"
                  //step="1"
                  value={ContactNo}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setContactNo(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label">
                Address:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter Address"
                  style={inputStyle}
                  name="Address"
                  id="Address"
                  //min="0"
                  //step="1"
                  value={Address}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setAddress(e.target.value);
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
    </>
  );
}
export default TransportDriverCreate;
