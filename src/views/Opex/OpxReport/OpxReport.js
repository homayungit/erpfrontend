import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useHistory } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Button, Modal, Header, Form, Card, Row, Col } from "react-bootstrap";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import _ from "lodash";
import ImageBaseURL from "src/axios/ImageUrl";
import ReportBaseURL from "src/axios/ReportUrl";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Table from "react-bootstrap/Table";

import { v4 } from "uuid";
import { red } from "@material-ui/core/colors";
// import {DragDropContext, Droppable, Draggable} from "react-beautiful-dnd";
// require("./styles2.css");
const item = {
  id: v4(),
  name: "Clean the house",
};

const item2 = {
  id: v4(),
  name: "Wash the car",
};

function OpxReport() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  $(document).keydown(function (e) {
    // ESCAPE key pressed
    if (e.keyCode == 27) {
      return false;
    }
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );



  const [departmentData, setDepartmentData] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: "",
  });

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [probNoList, setProbNoList] = useState([]);
  const [selectedProbNo, setSelectedProbNo] = useState({
    label: "",
    value: "",
  });

  const [fromdates, setFromDates] = useState("");
  const [todates, setToDates] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  const globalValue = useContext(GlobalValue);

  const resetForm = (e) => {
    debugger;
    e.preventDefault();
    setProbNoList([]);
    setSelectedProbNo({ value: "", label: "" });

    setFromDates("");
    setToDates("");
    getDate();

    // loadProblemNoOptions(0);
    // setTimeout(function () {
    //   $("#search").trigger("click");
    // }, 500);
  };

  const loadProblemNoOptions = (probNo) => {
    debugger;
    return instance
      .post(`Common/GetDropDownProblemNoOptions/${
        encodeURIComponent(probNo)}`)
      .then((res) => {
        debugger;
        // var arr = [];
        var result = res.data.res;
        setProbNoList(result);
      });
  };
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

  useEffect(() => {
    getDate();

    loadDepartmentOptions();
    loadUserOptions(0, 0);
    loadProblemNoOptions(0);
    // setTimeout(function () {
    //   $("#search").trigger("click");
    // }, 500);
  }, []);

  const handleViews = () => {
    const fromdate = fromdates;
    const todate = todates;
    const probNo = selectedProbNo.label;

    debugger;
    if (fromdate && todate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Opx/OpxReport/Opx.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate +
        "&probNo=" +
        probNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      debugger;
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  // const getDate = () => {
  //   var date = new Date();

  //   var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  //   var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

  //   let firstDayMonth = String(firstDay.getMonth() + 1);
  //   let firstDayDate = String(firstDay.getDate());
  //   let firstDayYear = String(firstDay.getFullYear());

  //   let LastDayMonth = String(lastDay.getMonth() + 1);
  //   let lasttDayDate = String(lastDay.getDate());
  //   let lastDayYear = String(lastDay.getFullYear());

  //   if (firstDayMonth.length < 2) firstDayMonth = "0" + firstDayMonth;
  //   if (LastDayMonth.length < 2) LastDayMonth = "0" + LastDayMonth;

  //   if (firstDayDate.length < 2) firstDayDate = "0" + firstDayDate;
  //   if (lasttDayDate.length < 2) lasttDayDate = "0" + lasttDayDate;

  //   const fromDate = `${firstDayYear}-${firstDayMonth}-${firstDayDate}`;
  //   const toDate = `${lastDayYear}-${LastDayMonth}-${lasttDayDate}`;

  //   setFromDates(fromDate);
  //   setToDates(toDate);
  // };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);

    let lastmonth;
    if (String(d.getMonth()) == "0") {
      lastmonth = "12";
    } else {
      lastmonth = String(d.getMonth());
    }

    let day = String(d.getDate());
    let lastmonthday;
    if (day.length > 1) {
      lastmonthday = String(d.getDate() - 1);
    } else {
      lastmonthday = String(d.getDate());
    }
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (lastmonth.length < 2) lastmonth = "0" + lastmonth;

    if (day.length < 2) day = "0" + day;
    if (lastmonthday.length < 2) lastmonthday = "0" + lastmonthday;

    const fromdate = `${year}-${lastmonth}-${lastmonthday}`;
    const today = `${year}-${month}-${day}`;
    debugger;
    setFromDates(fromdate);
    setToDates(today);
  };

  return (
    <>
      <ToastLoad />

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdates}
                      // value={fromdate}
                      onChange={(e) => {
                        if (e.target.value > todates ? todates : 0) {
                          toast.error(
                            "To Date must be equal or greater than from date..!"
                          );
                          setIsDisabled(true);
                          setFromDates(e.target.value);
                        } else {
                          setFromDates(e.target.value);
                          setIsDisabled(false);
                        }
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todates}
                      // value={fromdate}
                      onChange={(e) => {
                        if (e.target.value < fromdates ? fromdates : 0) {
                          toast.error(
                            "To Date must be equal or greater than from date..!"
                          );
                          setIsDisabled(true);
                          setToDates(e.target.value);
                        } else {
                          setToDates(e.target.value);
                          setIsDisabled(false);
                        }
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right ">
                      Problem No:
                    </label>
                  </div>

                  <div className="col-lg-7 ">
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
                              // width: 200,
                            }),
                          }}
                          // getOptionLabel={(e) => e.username}
                          // getOptionValue={(e) => e.id}
                          options={probNoList ? probNoList : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedProbNo({
                                label: val.label,
                                value: val.value,
                              })
                              // setIsSubmitDisabled(false)
                            )
                          }
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadProblemNoOptions(val);
                              //   setisView(false);
                            }
                          }}
                          value={{
                            value: selectedProbNo.value,
                            label: selectedProbNo.label,
                          }}
                        />
                      )}
                      name="user"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <button
                  type="button"
                  id="search"
                  className="btn btn-info"
                  //   onClick={() => {
                  //     if (fromdates !== null && todates == null) {
                  //       toast.error("Plese Select From Date and To Date");
                  //     } else if (fromdates == null && todates !== null) {
                  //       toast.error("Plese Select FromDate and To Date");
                  //     } else {
                  //       console.log("a");
                  //     }
                  //   }}
                  onClick={() => {
                    handleViews();
                  }}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                  // disabled={isDisabled}
                >
                  {/* <i className="fa fa-search mr-2"> </i> */}
                  View
                </button>

                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default OpxReport;
