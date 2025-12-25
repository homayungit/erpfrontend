import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import AsyncSelect from "react-select/async";

const EditGmtSubType = (props) => {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    gmtsubtypename: "",
    gmttypename: "",
    gmttypeid: "",
    remarks: "",
    active: "",
  };

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    debugger;
    const result = await instance.post(`GMTType/GetGmtSubTypeByID/${
      encodeURIComponent(Id)}`);

    seteditdata(result.data.res);
  };

  const schema = Yup.object().shape({
    gmtsubtypename: Yup.string().required("Gmt Sub Type Name is required"),
    gmttypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    remarks: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const loadGmtType = () => {
    return instance
      .post("GMTType/GetDropDownGmtType")
      .then((res) => res.data.res);
  };

  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };

  const onSubmit = async (editdata) => {
    var fdata = {
      ...editdata,

      gmttypeid: editdata.gmttypeid.value,
    };
    var finaldata = { ...fdata, ...globalValue };
    console.log(finaldata);
    await instance
      .post("GMTType/CreateUpdateGmtSubType", JSON.stringify(finaldata))
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(reset(), GetByID());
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
              onChange={onInputChange}
              ref={register}
            />

            <div className="col-md-5">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Gmt Type Name:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="gmttypeid"
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          //value={selectedUserType}
                          defaultValue={{
                            value: editdata.gmttypeid,
                            label: editdata.gmttypename,
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadGmtType}
                          //onInputChange={handleInputChange}
                          //onChange={handleChangeUserType}
                        />
                      }
                    />
                    {errors.gmttypeid && (
                      <span style={{ color: "hotpink" }}>
                        {errors.gmttypeid.value.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Gmt Sub Type Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="gmtsubtypename"
                      placeholder="Enter Gmt Sub Type Name"
                      ref={register}
                      onChange={onInputChange}
                      value={editdata.gmtsubtypename}
                    />
                    {errors.gmtsubtypename && (
                      <span style={{ color: "hotpink" }}>
                        {errors.gmtsubtypename.message}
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

export default EditGmtSubType;
