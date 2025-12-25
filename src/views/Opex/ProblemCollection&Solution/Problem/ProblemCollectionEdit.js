import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ImageBaseURL from "src/axios/ImageUrl";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import background from "../../../../assets/icons/images/form.jpg";

// require("./styles2.css");

function ProblemCollectionEdit() {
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
  const [newPictures, setNewPictures] = useState([]);

  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: "",
  });
  const [problemNumber, setProblemNumber] = useState();
  const [departmentData, setDepartmentData] = useState([]);

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  const { Id } = useParams();
  //console.log(decoded);
  const globalValue = useContext(GlobalValue);
  var username = decoded.fullname;

  const [priorityList, setPriorityList] = useState([]);
  const [selectedPriority, setSelectedPriority] = useState({
    label: "",
    value: "",
  });

  const [currentDate, setCurrentDate] = useState(null);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [userList, setUserList] = useState([]);

  const [date, setDate] = useState(null);

  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [collectionId, setCollectionId] = useState();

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
    GetMasterByID();
    loadYear();
    getDate();
    loadUserOptions(0, selectedDepartment.value ? selectedDepartment.value : 0);
    loadProblemFoundFrom();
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
  const GetMasterByID = async () => {
    debugger;
    instance
      .post(`ProblemType/get_opx_problem_collection_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        //debugger;
        console.log("result :", result);

        if (result !== null) {
          setProblemNumber(result[0].ProblemIdentity);
          setCollectionId(result[0].Id);
          setDate(result[0].Date);
          setProblems(result[0].Problem);
          setPerimeter(result[0].Perimeter);
          setSelectedUser({
            label: result[0].ResponsiblePersonName,
            value: parseInt(result[0].ResponsiblePersonId),
          });
          setDeadline(result[0].DeadlineTime);
          setSelectedProblemFoundFrom({
            label: result[0].ProblemFoundType,
            value: result[0].ProblemTypeId,
          });
          if (parseInt(result[0].Priority) === 1) {
            setSelectedPriority({
              label: "High",
              value: result[0].Priority,
            });
          } else if (parseInt(result[0].Priority) === 2) {
            setSelectedPriority({
              label: "Medium",
              value: result[0].Priority,
            });
          } else if (parseInt(result[0].Priority) === 3) {
            setSelectedPriority({
              label: "Low",
              value: result[0].Priority,
            });
          }

          setSelectedDepartment({
            label: result[0].DepartmentName,
            value: result[0].DepartmentId,
          });
          //debugger;
          document.getElementById("textarea").value = result[0].Expectation;
          document.getElementById("problem").value = result[0].Problem;
          document.getElementById("perimeter").value = result[0].Perimeter;

          const tempAr = [];
          result[0].problemImages.forEach((elem) => {
            tempAr.push({
              data: elem.id,
              url: ImageBaseURL + "ProblemImages/" + elem.url,
            });

            // console.log(tempAr);
          });
          setPictures((f) => tempAr);
          setPicturesShow(true);
          // setSelectedCompany({
          //   label: result[0].CompanyName,
          //   value: result[0].CompanyId,
          // });
        }
      });
  };

  function deleteFile(e) {
    debugger;
    const s = pictures.filter((item, index) => index !== e);
    const imgId = pictures[e].data;
    const fileName = pictures[e].url.split(ImageBaseURL + "ProblemImages/");
    let imageURL = fileName[1];

    if (typeof imgId == "number") {
      var finaldata = {};
      // //debugger;
      var finaldata = {
        id: imgId,
        ImageURL: imageURL,
        ...globalValue,
      };

      confirmAlert({
        customUI: ({ onClose }) => {
          return (
            <div className="alert alert-success">
              <h1>Are you sure?</h1>
              <p>You want to delete this record?</p>
              <button className="btn btn-danger" onClick={onClose}>
                No
              </button>{" "}
              <button
                className="btn btn-success"
                onClick={() => {
                  instance
                    .post(
                      "ProblemType/Delete_Opx_Problem_Image",
                      JSON.stringify(finaldata)
                    )
                    .then((res) => {
                      if (res) {
                        toast.success("SuccessFully Deleted");
                        setPictures(s);
                      }
                    })
                    .catch((error) => console.log(error))
                    .finally();
                  onClose();
                }}
              >
                Yes, Delete it!
              </button>
            </div>
          );
        },
      });
    } else {
      setPictures(s);
      document.getElementById("file").value = "";
    }
  }
  const handleImageUpload = (e) => {
    //debugger;
    const tempArr = [];

    [...e.target.files].forEach((file) => {
      tempArr.push({
        data: file,
        url: URL.createObjectURL(file),
      });
    });

    setPictures([...pictures, ...tempArr]);
    setNewPictures([...newPictures, ...tempArr]);
    setPicturesShow(true);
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

  const loadProblemFoundFrom = () => {
    //debugger;
    instance.post("Common/get_dropdown_problem_type").then((res) => {
      console.log(res.data.res);
      //debugger;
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
    var proble = document.getElementById("problem").value;
    var perimet = document.getElementById("perimeter").value;
    //debugger;
    if (
      date &&
      // problems &&
      // perimeter &&
      proble !== "" &&
      perimet !== "" &&
      selectedProblemFoundFrom.value &&
      selectedUser.value &&
      selectedDepartment.value
      //deadline
    ) {
      var checkMaster = {};
      checkMaster.id = collectionId;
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
      checkMaster.status = 1;
      checkMaster.active = 1;

      const master = { ...checkMaster, ...globalValue };

      instance
        .post(
          // "sewing_line/Ppc_Sewing_Input_Master_Insert",
          "ProblemType/Opx_Problem_Collection_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          //debugger;

          // var probId = parseInt(res.data.res);

          if (newPictures.length > 0) {
            newPictures.forEach((elem) => {
              //debugger;
              if (elem.url !== "") {
                let form = new FormData();
                form.append("id", 0);
                form.append("problemId", parseInt(res.data.res));
                form.append("File", elem.data);
                form.append("ImageUrl", elem.url);
                form.append("active", 1);
                form.append("userid", globalValue.userid);
                form.append("adloginid", globalValue.adloginid);
                instance
                  .post("ProblemType/CreateUpdateProblemImage", form)
                  .then((response) => {
                    // console.log(response);
                  });
                // }
              }
            });
          }
          // else {
          //   toast.error(`Problem data not found`);
          // }

          //debugger;
          resetForm();
          toast.success(`Successfully Saved`);
          setPictures([]);
          setNewPictures([]);
          document.getElementById("file").value = "";

          // resetForm();
          // // setMasterId(parseInt(res.data.res));
          // toast.success(`Successfully Saved`);
          setTimeout(function () {
            GetMasterByID();
            // backToList();
          }, 500);
        });
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };

  // var ttl = 0;
  const onInputChange = (name, data, e) => {};

  const resetForm = (e) => {
    //debugger;
    //e.preventDefault();

    setProblems("");
    setPerimeter("");
    document.getElementById("problem").value = "";
    document.getElementById("perimeter").value = "";
    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    setDeadline("");
    document.getElementById("file").value = "";
    setPictures([]);
    setNewPictures([]);
    setProblemFoundFromOptions([]);
    setSelectedProblemFoundFrom({ label: "", value: "" });
    setSelectedDepartment({ label: "", value: "" });
    setSelectedPriority({ label: "", value: "" });
    setPriorityList([]);
    document.getElementById("textarea").value = "";
    loadYear();
    getDate();
    loadUserOptions(0, 0);
    loadProblemFoundFrom();
    //GetMasterByID();
  };

  return (
    <>
      <ToastLoad />
      {/* <div className="card col-md-6">
        <div>
          <div
            className="card-body"
            //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row ">
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">Date: </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="date"
                      style={inputStyle}
                      name="date"
                      id="date"
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label required">
                      Problems:
                    </label>
                    <div className="col-md-6">
                      <input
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
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label required">
                      Perimeter:
                    </label>
                    <div className="col-md-6">
                      <input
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
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label pull-right required">
                      Responsible:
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
                              loadUserOptions(val);
                              //   setisView(false);
                            }
                          }}
                          value={{
                            value: selectedUser.value,
                            label: selectedUser.label,
                          }}
                        />
                      )}
                      name="user"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label ">Priority:</label>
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

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label">Deadline: </label>
                  </div>
                  <div className="col-lg-6">
                    <input
                      type="date"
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

              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">
                      Problem Found From:
                    </label>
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
              <div className="form-group col-md-12">
                <div className="row">
                  <div className="col-lg-3 text-right">
                    <label className="control-label required">
                      Department:
                    </label>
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
                          onChange={(e) => {
                            onChange(e.label);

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
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label">
                      Expectation:
                    </label>
                    <div className="col-md-6">
                      <textarea
                        id="textarea"
                        name="w3review"
                        rows="4"
                        style={{ width: "100%" }}
                        // value={expectation ? expectation : ""}
                        placeholder="Enter your expectation"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label">Images:</label>
                    <div className="col-md-6">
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
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label"></label>
                    <div className="col-md-6">
                      {picturesShow && pictures
                        ? pictures.map((pic, index) => (
                            <>
                              <img
                                style={{ width: "100px", height: "100px" }}
                                src={pic?.url}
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

              <div className="form-group col-md-9 justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button className="btn btn-primary" onClick={postAllData}>
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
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
      </div> */}
      <div
        className="card col-md-8"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="form-row">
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
              <div className="form-group col-md-6">
                <div className="form-horizontal">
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
              <div className="form-group col-md-6">
                <div className="form-horizontal">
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
                      style={inputStyle}
                      name="deadline"
                      id="deadline"
                      value={deadline ? deadline : ""}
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
                    <label className="col-md-3 control-label"></label>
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
export default ProblemCollectionEdit;
