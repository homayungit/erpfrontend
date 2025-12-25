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

function MeasurementUnitEdit() {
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
    const result = await instance.post(`MeasurementUnit/get_measurementunit_by_id/${
      encodeURIComponent(Id)}`);
    //console.log(result);
    seteditdata(result.data);
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    measurementunitshortname: Yup.string().required("Measurement unit shortname is required"),
    measurementunitname: Yup.string().required("Measurement unit name is required")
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
      .post("MeasurementUnit/AddUpdateMeasurementUnit", JSON.stringify(fdata))
      .then((res) => {
        //console.log(res);
        
        res.data == "Updated"
          ? toast.success(res.data)
          : toast.warning(res.data);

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
                <label className="col-md-5  control-label required">
                Measurement Unit Short Name:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="measurementunitshortname"
                    placeholder="Enter Measurement Unit ShortName"
                    defaultValue={editdata.measurementunitshortname}
                    ref={register}
                  />
                  {errors.measurementunitshortname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.measurementunitshortname.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label required">
                Measurement Unit Name:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="measurementunitname"
                    placeholder="Enter Measurement Unit Name"
                    defaultValue={editdata.measurementunitname}
                    ref={register}
                  />
                  {errors.measurementunitname && (
                    <span style={{ color: "hotpink" }}>
                      {errors.measurementunitname.message}
                    </span>
                  )}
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

export default MeasurementUnitEdit;
