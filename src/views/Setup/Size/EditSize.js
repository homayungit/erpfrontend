import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import AsyncSelect from "react-select/async";
import { Checkbox } from "antd";

function EditSize() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const loadSizeGroupOptions = () => {
    return instance
      .post("Common/GetDropDownSizeGroup")
      .then((res) => res.data.res);
  };
  const [checkbox, setcheckbox] = useState();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    id: "",
    sizename: "",
    sizegroupid: "",
    iscommon: "",
    remarks: ""
  };
  function onChange(e) {
    //console.log(`checked = ${e.target.checked}`);
    setcheckbox(e.target.checked);
  }

  const [editdata, seteditdata] = useState(initialValue);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    const headers = {
      "Content-Type": "application/json",
    };

    const result = await instance.post(`Size/GetByID/${
      encodeURIComponent(Id)}`, { headers });

    seteditdata(result.data.res);
    console.log(result.data.res)
  };
  const schema = Yup.object().shape({
    sizename: Yup.string().required("Size Name is required"),
    iscommon: Yup.boolean(),
    sizegroupid: Yup.object().shape({
      value: Yup.string(),
    }),
    remarks: Yup.string(),
  });
  const { register, handleSubmit, errors, reset, control } = useForm({
    resolver: yupResolver(schema),
  });
  const onInputChange = (e) => {
    seteditdata({ ...editdata, [e.target.name]: e.target.value });
  };
  const onSubmit = async (editdata) => {
    var iscommon = 0;
    if (checkbox == true) {
      iscommon = 1;
    }
    var fdata = {
      ...editdata,
      iscommon: iscommon,
      sizegroupid: editdata.sizegroupid.value,
    };
    var finaldata = { ...fdata, ...globalValue };
    console.log(finaldata);
    await instance
      .post("Size/CreateUpdate", JSON.stringify(finaldata))
      .then((res) => history.goBack())
      .catch((error) => console.log(error))
      .finally(
        reset({
          sizegroupid: {
            value: "",
          },
        })
      );
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem"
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
                    Size Group:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="sizegroupid"
                      defaultValue={{
                        value: editdata.sizegroupid,
                        label: editdata.sizegroupname,
                      }}
                      as={
                        <AsyncSelect
                          cacheOptions
                          defaultOptions
                          //value={selectedUserType}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          loadOptions={loadSizeGroupOptions}
                        //onChange={handleChangeUserType}
                        //isClearable={true}
                        />
                      }
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <label className="col-md-3  control-label required">
                    Size Name:
                  </label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="sizename"
                      value={editdata.sizename}
                      onChange={onInputChange}
                      placeholder="Enter Size Name"
                      ref={register}
                    />
                    {errors.sizename && (
                      <span style={{ color: "hotpink" }}>
                        {errors.sizename.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="row form-group">
                  <label className="col-md-3  control-label">Set Name:</label>
                  <div className="col-md-8 ">
                    <input
                      type="text"
                      style={inputStyle}
                      name="remarks"
                      value={editdata.remarks || ""}
                      onChange={onInputChange}
                      placeholder="Enter Set Name"
                      ref={register}
                    />
                  </div>
                </div>
                <div className="row form-group">
                  <div className="col-md-3 "></div>
                  <div className="col-md-8 ">
                    <Checkbox
                      name="iscommon"
                      defaultChecked={editdata.iscommon == 1 ? true : false}
                      onChange={onChange}
                      ref={register}
                    >
                      IsCommon
                    </Checkbox>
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

export default EditSize;
