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

function TransportCoverVanEdit() {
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

  const [masterId, setMasterId] = useState();
  const [transportCompanyOption, setTransportCompanyOption] = useState([]);
  const [selectedTransportCompany, setSelectedtransportCompany] = useState({
    label: "",
    value: "",
  });

  const [ContactNo, setContactNo] = useState();
  const [CoverVanNo, setCoverVanNo] = useState();
  const [Remarks, setRemarks] = useState();

  useEffect(() => {
    GetByID();
    //loadTransportCompany();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(
      `TransportCoverVan/get_cover_van_by_id/${
        encodeURIComponent(Id)}`
    );

    setMasterId(result.data.res.id);
    setSelectedtransportCompany({
      label: result.data.res.transportcompany,
      value: result.data.res.transportcompanyid,
    });
    setCoverVanNo(result.data.res.covervanno);
    setContactNo(result.data.res.contactno);
    setRemarks(result.data.res.remarks);
  };

  const resetForm = (e) => {
    setTransportCompanyOption([]);
    setSelectedtransportCompany({ label: "", value: "" });
    setContactNo("");
    setCoverVanNo("");
    setRemarks("");
  };

  const postAllData = () => {
    //debugger

    const masterData = {};

    masterData.id = masterId;
    masterData.transportcompanyid = selectedTransportCompany.value;
    masterData.covervanno = CoverVanNo;
    masterData.contactno = ContactNo;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.remarks = Remarks;

    const master = { ...masterData, ...globalValue };

    if (masterData.transportcompanyid && masterData.covervanno && masterData.contactno) {
      instance
        .post(
          "TransportCoverVan/AddUpdateCoverVan",
          JSON.stringify(master)
        )
        .then(
          (res) =>
            res.data.res == "Duplicate found"
              ? toast.success(res.data.res)
              : toast.success("Updated"),
          resetForm(),
          backToList(),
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
                      }}
                      value={{
                        value: selectedTransportCompany.value,
                        label: selectedTransportCompany.label,
                      }}
                      isDisabled
                    />
                  )}
                  name="transportCompany"
                  control={control}
                />
              </div>
            </div>
            <div className="row form-group">
              <label className="col-md-3  control-label required">
              Cover Van No:
              </label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter License"
                  style={inputStyle}
                  name="CoverVanNo"
                  id="CoverVanNo"
                  //min="0"
                  //step="1"
                  value={CoverVanNo}
                  ref={register({ required: true })}
                  onChange={(e) => {
                    setCoverVanNo(e.target.value);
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
                  placeholder="Enter License"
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
              <label className="col-md-3  control-label">Remarks:</label>
              <div className="col-md-7">
                <input
                  autocomplete="off"
                  type="text"
                  placeholder="Enter License"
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
                title="Update"
              >
                <i className="fa fa-floppy-o"></i> Update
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
export default TransportCoverVanEdit;
