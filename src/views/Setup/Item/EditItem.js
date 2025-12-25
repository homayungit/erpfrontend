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

const EditItem = (props) => {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    itemsortname: "",
    itemname: "",
    remarks: "",
    active: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    const result = await instance.post(`Item/GetById/${encodeURIComponent(Id)}`);

    seteditdata(result.data.res);
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
    itemsortname: Yup.string().required("GMT. Type Sort Name is required"),
    itemname: Yup.string().required("GMT. Type is required"),

    active: Yup.number(),
    remarks: Yup.string(),
  });
  const { register, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    var finaldata = { ...data, ...globalValue };
    console.log(finaldata);
    await instance
      .post("Item/CreateUpdate", JSON.stringify(finaldata))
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
              defaultValue={editdata.id}
              ref={register}
            />

            <div className="col-md-5">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    GMT. Type Sort Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="itemsortname"
                      defaultValue={editdata.itemsortname}
                      placeholder="Enter GMT. Type Sort Name"
                      ref={register}
                    />
                    {errors.itemsortname && (
                      <span style={{ color: "hotpink" }}>
                        {errors.itemsortname.message}
                      </span>
                    )}
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    GMT. Type:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="itemname"
                      defaultValue={editdata.itemname}
                      placeholder="Enter GMT. Type Name"
                      ref={register}
                    />
                    {errors.itemname && (
                      <span style={{ color: "hotpink" }}>
                        {errors.itemname.message}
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
                      defaultValue={editdata.remarks || ""}
                      placeholder="Enter Remarks"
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
};

export default EditItem;
