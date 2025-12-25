import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";

function EditCaptypeGroupList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    captypegroupname: "",

    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`Capacitygroup/GetByID/${
      encodeURIComponent(Id)}`);

    seteditdata(result.data.res);
  };
  const schema = Yup.object().shape({
    captypegroupname: Yup.string().required("Captype Group is required"),
  });
  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  const onSubmit = async (editdata) => {
    var finaldata = { ...editdata, ...globalValue };
    // console.log(finaldata);
    await instance
      .post("Capacitygroup/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => history.goBack())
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
              value={editdata.id}
              onChange={onInputChange}
              ref={register}
            />

            <div className="col-md-5">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Cap Type Group Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="captypegroupname"
                      value={editdata.captypegroupname}
                      onChange={onInputChange}
                      placeholder="Enter Cap Type Group Name"
                      ref={register}
                    />
                    {errors.captypegroupname && (
                      <span style={{ color: "hotpink" }}>
                        {errors.captypegroupname.message}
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
                      value={editdata.remarks || ""}
                      onChange={onInputChange}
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

export default EditCaptypeGroupList;
