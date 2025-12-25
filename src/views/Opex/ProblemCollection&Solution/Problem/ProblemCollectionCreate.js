import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import { set } from "lodash";
import { Gradient } from "@material-ui/icons";
import background from "../../../../assets/icons/images/form.jpg";

// require("./styles2.css");

function ProblemCollection() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const inputStyle1 = {
    fontSize: "15px",
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const schema = Yup.object().shape({
    id: Yup.string(),
    date: Yup.string().required("Please Select"),
    problems: Yup.string().required("Please Select"),
    perimeter: Yup.string().required("Please Select"),
    deadline: Yup.string().required("Please Select"),
    selectedUser: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    selectedProblemFoundFrom: Yup.object().shape({
      label: Yup.string(),
    }),
    selectedDepartment: Yup.object().shape({
      label: Yup.string(),
    }),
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
  const [picturesShow, setPicturesShow] = useState(false);
  const [pictures, setPictures] = useState([]);

  const [problemNumber, setProblemNumber] = useState();
  const [departmentData, setDepartmentData] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: "",
  });

  const [priorityList, setPriorityList] = useState([]);
  const [selectedPriority, setSelectedPriority] = useState({
    label: "",
    value: "",
  });

  const [check, setCheck] = useState("");

  // const [pictures, setPictures] = useState([
  //   {
  //     data: [],
  //     url: "",
  //   },
  // ]);
  function deleteFile(e) {
    debugger;
    const s = pictures.filter((item, index) => index !== e);
    setPictures(s);

    console.log(s);
  }
  const handleImageUpload = (e) => {
    debugger;
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      console.log("file >>> ", file);

      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
      });
      debugger;
      console.log("pictures >> ", pictures);
    });

    setPictures([...pictures, ...tempArr]);
    setPicturesShow(true);
  };
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  //console.log(decoded);
  const globalValue = useContext(GlobalValue);
  var username = decoded.fullname;

  const [currentDate, setCurrentDate] = useState(null);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [userList, setUserList] = useState([]);

  const [date, setDate] = useState(null);

  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [problemFoundFromOptions, setProblemFoundFromOptions] = useState([]);
  const [selectedProblemFoundFrom, setSelectedProblemFoundFrom] = useState({
    label: "",
    value: "",
  });

  const [yearValue, setYearValue] = useState(null);
  const [selectedYear, setSelecteYear] = useState({
    label: "",
    value: "",
  });

  const [data, setData] = useState([]);
  const [deadline, setDeadline] = useState(null);

  const [problems, setProblems] = useState(null);
  const [perimeter, setPerimeter] = useState(null);
  const [expectation, setExpectation] = useState("");
  const [sizeOption, setSizeOption] = useState(null);


  useEffect(() => {
    console.log(problems ? problems : "");
    console.log(perimeter ? perimeter : "");
    loadYear();
    loadProblemFoundFrom();
    loadUserOptions(0, 0);
    getDate();
    loadDepartmentOptions();
    setPriorityList([
      { label: "High", value: 1 },
      { label: "Medium", value: 2 },
      { label: "Low", value: 3 },
    ]);
  }, []);
  const loadDepartmentOptions = () => {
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

  const loadUserOptions = (id, deptId) => {
    debugger;
    // console.log(id);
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
  const loadProblemNumber = (probId) => {
    debugger;

    instance.post(`ProblemType/GetProblemNumber/${
      encodeURIComponent(probId)}`).then((res) => {
      if (res.data.res) {
        var result = JSON.parse(res.data.res)[0];
        setProblemNumber(result.ProblemIdentity);
      }
    });
  };

  const loadProblemFoundFrom = () => {
    debugger;
    instance.post("Common/get_dropdown_problem_type").then((res) => {
      // console.log(res.data.res);
      debugger;
      setProblemFoundFromOptions(res.data.res);
    });
  };

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setDate(today);
    setCurrentDate(today);
  };

  const loadYear = () => {
    return instance.post("Common/GetYear").then((res) => {
      setYearValue(res.data.res);
      var currentYear = new Date().getFullYear();
      //setSelecteYear({label :res.data.res.label === currentYear, value:21})
      // res.data.res.filter(word => word.length > 6)
      res.data.res.filter((element) => {
        if (element.label == currentYear) {
          setSelecteYear({ label: element.label, value: element.value });
        }
      });
    });
  };

  const postAllData = () => {
    // debugger;
    var proble = document.getElementById("problem").value;
    var perimet = document.getElementById("perimeter").value;
    // console.log(pictures);
    // return;
    if (
      date &&
      // problems &&
      // perimeter &&
      proble !== "" &&
      perimet !== "" &&
      selectedProblemFoundFrom.value &&
      selectedUser.value &&
      selectedDepartment.value
      // deadline
    ) {
      // if (date > deadline) {
      //   toast.error("Today's date can't greater than deadline date..!");
      // } else {
      var checkMaster = {};
      checkMaster.id = 0;
      checkMaster.date = date ? date : "";
      // checkMaster.problem = problems ? problems : "";
      // checkMaster.perimeter = perimeter ? perimeter : "";
      checkMaster.problem = document.getElementById("problem").value;
      checkMaster.perimeter = document.getElementById("perimeter").value;
      checkMaster.problemFoundTypeId = selectedProblemFoundFrom.value;
      checkMaster.priority = selectedPriority.value
        ? selectedPriority.value
        : null;
      checkMaster.expectation = document.getElementById("textarea").value;
      checkMaster.departmentId = selectedDepartment.value;
      checkMaster.responsiblePersonId = JSON.stringify(selectedUser.value);
      checkMaster.deadlineTime = deadline ? deadline : null;
      checkMaster.assignPersonId = JSON.stringify(selectedUser.value);
      //checkMaster.imageUrl=problem;
      checkMaster.status = 1;
      checkMaster.active = 1;

      const master = { ...checkMaster, ...globalValue };

      instance
        .post(
          "ProblemType/Opx_Problem_Collection_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res !== null) {
            // debugger;
            // var probId = res.data.res;
            // instance
            //   .post(`ProblemType/GetProblemNumber/${probId}`)
            //   .then((res) => {
            //     debugger;
            //     var result = JSON.parse(res.data.res);
            //     setProblemNumber(result.ProblemIdentity);
            //   });
            var probId = res.data.res;

            loadProblemNumber(probId);
            if (pictures.length > 0) {
              pictures.forEach((elem) => {
                // debugger;
                // if (elem.tableData.checked) {
                let form = new FormData();
                form.append("id", 0);
                form.append("problemId", parseInt(res.data.res));
                form.append("File", elem.data);
                form.append("ImageUrl", elem.url);
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);

                console.log("Form Data 1: ", form);
                debugger;
                instance
                  .post("ProblemType/CreateUpdateProblemImage", form)
                  .then((response) => {
                    console.log(response);
                    console.log("Form Data 2: ", form);
                  });
                // }
              });
            }
            //  else {
            //   toast.error(`Problem data not found`);
            // }

            debugger;
            resetForm();
            toast.success(`Successfully Saved`);
            setPictures([]);
            document.getElementById("file").value = "";
          }
        });
      // }
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };

  // var ttl = 0;
  const onInputChange = (name, data, e) => {};

  const resetForm = (e) => {
    debugger;
    //e.preventDefault();

    setProblems("");
    setPerimeter("");
    document.getElementById("problem").value = "";
    document.getElementById("perimeter").value = "";
    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    setDeadline("");
    setPictures([]);
    document.getElementById("file").value = "";
    setProblemFoundFromOptions([]);
    setSelectedProblemFoundFrom({ label: "", value: "" });
    setSelectedPriority({ label: "", value: "" });
    setPriorityList([]);
    setSelectedDepartment({ label: "", value: "" });
    document.getElementById("textarea").value = "";
    loadYear();
    getDate();
    loadUserOptions(0, 0);
    loadProblemFoundFrom();
  };

  return (
    <>
      <ToastLoad />
      <div
        className="card col-md-8"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="form-row ">
          <div
            className="card-body col-md-12"
            //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required text-white">
                      Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-9">
                    <input
                      type="date"
                      style={inputStyle}
                      name="date"
                      id="date"
                      defaultValue={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row ">
              <div className="form-group col-md-6  mb-4 mb-4">
                <div className="form-horizontal mt-3">
                  <div className="row form-group">
                    <label className="col-md-3 control-label required text-white">
                      Problem:
                    </label>
                    <div className="col-md-9">
                      {/* <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        min="0"
                        // step="1"
                        ref={register({ required: true })}
                        name="problems"
                        value={problems}
                        onChange={(e) => {
                          setProblems(e.target.value);
                        }}
                      /> */}
                      <textarea
                        id="problem"
                        name="problem"
                        rows="4"
                        style={{ width: "100%" }}
                        // value={expectation ? expectation : ""}
                        placeholder="Enter your expectation"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6   mb-4 ">
                <div className="form-horizontal mt-3">
                  <div className="row form-group">
                    <label className="col-md-3 control-label required text-white">
                      Perimeter / Location:
                    </label>
                    <div className="col-md-9">
                      {/* <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        min="0"
                        // step="1"
                        ref={register({ required: true })}
                        name="perimeter"
                        value={perimeter}
                        onChange={(e) => {
                          setPerimeter(e.target.value);
                        }}
                      /> */}

                      <textarea
                        id="perimeter"
                        name="perimeter"
                        rows="4"
                        style={{ width: "100%" }}
                        // value={expectation ? expectation : ""}
                        placeholder="Enter your expectation"
                        // onKeyUp={setCheck(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required text-white">
                      Responsible Department:
                    </label>
                  </div>
                  <div className="col-lg-9">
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
                          onChange={(e) => {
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
                      name="deptid"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label pull-right required text-white">
                      Responsible Person:
                    </label>
                  </div>

                  <div className="col-lg-9 ">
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
                              // width: 400,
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
                              loadUserOptions(
                                val,
                                selectedDepartment.value
                                  ? selectedDepartment.value
                                  : 0
                              );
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
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label text-white">
                      Expected Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-9">
                    <input
                      type="datetime-local"
                      // type="date"
                      style={inputStyle}
                      name="deadline"
                      id="deadline"
                      value={deadline}
                      onChange={(e) => {
                        setDeadline(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label text-white">
                      Priority:
                    </label>
                  </div>
                  <div className="col-lg-9">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={priorityList ? priorityList : []}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedPriority({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedPriority.value,
                            label: selectedPriority.label,
                          }}
                        />
                      )}
                      name="priority"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required text-white">
                      Collect From:
                    </label>
                  </div>
                  <div className="col-lg-9">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={
                            problemFoundFromOptions
                              ? problemFoundFromOptions
                              : []
                          }
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedProblemFoundFrom({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedProblemFoundFrom.value,
                            label: selectedProblemFoundFrom.label,
                          }}
                        />
                      )}
                      name="problemFoundFrom"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-6">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label text-white">
                      Expectation:
                    </label>
                    <div className="col-md-9">
                      <textarea
                        id="textarea"
                        name="w3review"
                        rows="4"
                        style={{ width: "100%" }}
                        // value={expectation ? expectation : ""}
                        placeholder="Enter your expectation"
                        // onKeyUp={setCheck(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label text-white">
                      Image:
                    </label>
                    <div className="col-md-9">
                      <input
                        id="file"
                        type="file"
                        multiple
                        onChange={handleImageUpload}
                        accept="image/*"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-6">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label text-white"></label>
                    <div className="col-md-9">
                      {picturesShow
                        ? pictures?.map((pic, index) => (
                            <>
                              <img
                                style={{ width: "100px", height: "100px" }}
                                src={pic.url}
                              />
                              <button
                                className="btn btn-danger p-3"
                                type="button"
                                onClick={() => deleteFile(index)}
                              >
                                delete
                              </button>
                            </>
                          ))
                        : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-12 justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={postAllData}>
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Save
                  </button>

                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {problemNumber && (
        <div className="form-row ">
          <div className="form-group col-md-8  mb-4 mb-4 bg-warning align-middle">
            <div className="form-horizontal mt-3">
              <div className="row form-group">
                <h1 className="col-md-6 control-label">Problem No:</h1>
                <div className="col-md-6">
                  <h1>{problemNumber ? problemNumber : ""}</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default ProblemCollection;
