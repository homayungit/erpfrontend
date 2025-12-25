import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import { error } from "jquery";
import ToastLoad from "src/reusable/ToastLoad";

function EditSizeGroup() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    sizegroupname: "",
    remarks: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`SizeGroup/GetByID/${Id}`);
    seteditdata({ ...result.data.res, remarks: result.data.res.comments });
  };
  const schema = Yup.object().shape({
    sizegroupname: Yup.string().required("Size Group Name is required"),
  });
  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };

  const onSubmit = async (editdata) => {
    var finaldata = { ...editdata, ...globalValue };

    await instance
      .post("SizeGroup/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => {
        if (res.data.res === "Duplicate found") {
          toast.success(res.data.res);
        } else {
          toast.success("Successfully Updated!!");
          setTimeout(() => {
            history.goBack();
          }, 2000);
        }
      })
      .catch((error) => console.log(error), toast.error(error.message))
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
     <ToastLoad />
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
                    Size Group Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="sizegroupname"
                      value={editdata.sizegroupname}
                      onChange={onInputChange}
                      placeholder="Enter LoadingPort Name"
                      ref={register}
                    />
                    {errors.sizegroupname && (
                      <span style={{ color: "hotpink" }}>
                        {errors.sizegroupname.message}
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

export default EditSizeGroup;
