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

function ProblemTypeEdit() {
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
    debugger;
    const result = await instance.post(
      `ProblemType/get_problem_type_by_id/${
        encodeURIComponent(Id)}`
    );
    console.log(result);
    seteditdata(result.data.res);
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    problemTypeName: Yup.string().required("Problem Type Name Required"),
    // contactno: Yup.string().required("Contact No is required"),
    comment: Yup.string(),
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
    data.ssogno = 0;
    var fdata = { ...data, ...globalValue };
    //console.log(fdata);
    await instance
      .post("ProblemType/AddUpdateProblemType", JSON.stringify(fdata))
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
                    Problem Type Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="problemTypeName"
                      placeholder="Enter Problem Name"
                      defaultValue={editdata.problemTypeName}
                      ref={register}
                    />
                    {errors.problemTypeName && (
                      <span style={{ color: "hotpink" }}>
                        {errors.problemTypeName.message}
                      </span>
                    )}
                  </div>
                </div>
                {/* <div className="row form-group">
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
                </div> */}
                <div className="row form-group">
                  <label className="col-md-3  control-label">Comment:</label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="comment"
                      placeholder="Enter Comment"
                      defaultValue={editdata.comment}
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

export default ProblemTypeEdit;
