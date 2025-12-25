import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";

function DepotEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    informationname: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  function onChange(e) {
    // console.log(`checked = ${e.target.checked}`);
    // setcheckbox(e.target.checked);
  }

  const GetByID = async () => {
    const result = await instance.post(`Depot/get_depot_by_id/${
      encodeURIComponent(Id)}`);
    console.log(result);
    seteditdata(result.data.res);
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    deponame: Yup.string().required("Depot is required"),
    contactno: Yup.string().required("Contact No is required"),
    address: Yup.string().required("Address is required"),
    remarks: Yup.string(),
  });

  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  const onSubmit = async (data) => {
    debugger;
    data.active = 1;
    data.ssogno=0;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("Depot/AddUpdateDepot", JSON.stringify(fdata))
      .then((res) => {
        toast.success(`Updated`);

        backToList();        
       
      })
      .catch((error) => console.log(error))
      .finally(reset());
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };

  return (
    <div>
      {editdata.id > 0 ? (
        <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div className="row ">
            <input
              type="hidden"
              name="id"
              defaultValue={editdata.id}
              ref={register}
            />

            <div className="col-md-5">
              <div className="form-horizontal">               
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Depot:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="deponame"
                    placeholder="Enter Depot"
                    defaultValue={editdata.deponame}
                    ref={register}
                  />
                  {errors.deponame && (
                    <span style={{ color: "hotpink" }}>
                      {errors.deponame.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Contact No:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="contactno"
                    placeholder="Enter Contact No"
                    defaultValue={editdata.contactno}
                    ref={register}
                  />
                  {errors.contactno && (
                    <span style={{ color: "hotpink" }}>
                      {errors.contactno.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label required">
                  Address:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="address"
                    placeholder="Enter Address"
                    defaultValue={editdata.address}
                    ref={register}
                  />
                  {errors.address && (
                    <span style={{ color: "hotpink" }}>
                      {errors.address.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-3  control-label">
                  Remarks:
                </label>
                <div className="col-md-8 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Remarks"
                    defaultValue={editdata.remarks}
                    ref={register}
                  />
                </div>
              </div>
              </div>
            </div>
          </div>
          <div className="row form-group ">
            <div className="col-lg-5">
              <ul className="list-inline m-0  pull-right">
                <li className="list-inline-item">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Save"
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
        </form>
      ) : (
        <LoaderBar />
      )}
    </div>
  );
}

export default DepotEdit;
