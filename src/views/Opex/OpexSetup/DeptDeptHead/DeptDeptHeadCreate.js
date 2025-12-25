import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";

function DeptDeptHeadCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const history = useHistory();

  const schema = Yup.object().shape({
    //id: Yup.string(),
    // problemTypeName: Yup.string().required("Problem Type Name Required"),
    // // contactno: Yup.string().required("Contact No is required"),
    // comment: Yup.string(),

    deptname: Yup.string().required("Department Name Required"),
    userlabel: Yup.string().required("Department Head Required"),
  });

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [departmentData, setDepartmentData] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: "",
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    setSelectedDepartment({
      value: "",
      lable: "",
    });
    setSelectedUser({
      value: "",
      lable: "",
    });
    setDepartmentData([]);
    setUserList([]);
    loadDepartmentOptions();
    loadUserOptions();
    reset();
    // e.preventDefault();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  useEffect(() => {
    loadUserOptions();
    loadDepartmentOptions();
  }, []);

  const loadDepartmentOptions = () => {
    debugger;
    return instance.post("Common/GetDropDownDepartment").then((res) => {
      var array = res.data.res;
      var xData = [];
      array.forEach((element) => {
        xData.push({ value: element.id, label: element.departmentname });
      });
      debugger;
      setDepartmentData(xData);
    });
  };

  const onSubmit = async (data) => {
    debugger;
    data.id = 0;
    data.active = 1;
    data.ssogno = 0;
    data.deptId = selectedDepartment.value ? selectedDepartment.value : 0;
    data.headId = selectedUser.value ? selectedUser.value : 0;

    var fdata = { ...data, ...globalValue };
    debugger;
    await instance
      .post("ProblemType/AddUpdateDeptDeptHead", JSON.stringify(fdata))
      .then(
        (res) =>
          res.data.res == "Duplicate found"
            ? toast.success(res.data.res)
            : toast.success("Saved"),

        resetForm()
      )
      .catch((error) => console.log(error));
  };

  const loadUserOptions = (id, deptId) => {
    debugger;
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    //debugger;
    return instance
      .post(`Common/GetDropDownUserByDeptId/${
        encodeURIComponent(id)}/${
          encodeURIComponent(deptId)}`)
      .then((res) => {
        var arr = [];
        var result = res.data.res;
        result.forEach((element) => {
          element.value = element.id;
          element.label = element.username;
          arr.push(element);
        });
        setUserList(arr);
      });
  };

  return (
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="form-row col-md-6">
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-3 text-right">
                <label className="control-label required ">Department:</label>
              </div>
              <div className="col-lg-6">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={departmentData ? departmentData : []}
                      // getOptionLabel={(e) => e.label}
                      // getOptionValue={(e) => e.value}
                      onChange={(e) => {
                        debugger;
                        onChange(e.label);
                        setSelectedUser({ label: "", value: "" });
                        setUserList([]);
                        loadUserOptions(0, e.value);
                        setSelectedDepartment({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedDepartment.value,
                        label: selectedDepartment.label,
                      }}
                    />
                  )}
                  name="deptname"
                  control={control}
                />
                {errors.deptname && (
                  <span style={{ color: "hotpink" }}>
                    {errors.deptname.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="form-group col-md-12">
            <div className="row">
              <div className="col-lg-3 text-right">
                <label className="control-label pull-right required ">
                  Department Head:
                </label>
              </div>

              <div className="col-lg-6 ">
                <Controller
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      // cacheOptions
                      // defaultOptions
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                          width: 400,
                        }),
                      }}
                      // getOptionLabel={(e) => e.username}
                      // getOptionValue={(e) => e.id}
                      options={userList ? userList : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedUser({
                            label: val.label,
                            value: val.value,
                          })
                          // setIsSubmitDisabled(false)
                        )
                      }
                      onInputChange={(val) => {
                        if (typeof val === "string") {
                          loadUserOptions(val, selectedDepartment.value);
                          //   setisView(false);
                        }
                      }}
                      value={{
                        value: selectedUser.value,
                        label: selectedUser.label,
                      }}
                    />
                  )}
                  name="userlabel"
                  control={control}
                />
                {errors.userlabel && (
                  <span style={{ color: "hotpink" }}>
                    {errors.userlabel.message}
                  </span>
                )}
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
      </form>
    </div>
  );
}

export default DeptDeptHeadCreate;
