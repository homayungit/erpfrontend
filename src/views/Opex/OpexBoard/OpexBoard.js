import React, { useState, useEffect, useContext } from "react";
import "../ProblemCollection&Solution/Solution/Solution";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useHistory } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Button, Modal, Header, Form, Card, Row, Col } from "react-bootstrap";
import _ from "lodash";
import ImageBaseURL from "src/axios/ImageUrl";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Table from "react-bootstrap/Table";
import Accordion from "react-bootstrap/Accordion";

import { v4 } from "uuid";
import { red } from "@material-ui/core/colors";
// import {DragDropContext, Droppable, Draggable} from "react-beautiful-dnd";
// require("./styles2.css");

function OpexBoard() {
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


  const defaultImageSrc = "/img/Blank.jpg";

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });

  const [borderStyle, setBorderStyle] = useState("red");
  const [data, setData] = useState([]);
  const [dataTodo, setDataTodo] = useState([]);
  const [dataInProgress, setDataInProgress] = useState([]);
  const [dataCompleted, setDataCompleted] = useState([]);
  const [fromdates, setFromDates] = useState("");
  const [todates, setToDates] = useState("");

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);

    return instance.post(`Common/GetDropDownUser/${
      encodeURIComponent(id)}`).then((res) => {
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

    loadUserOptions();

    loadProblemsTodo(1);

    setTimeout(function () {
      $("#search").trigger("click");
    }, 500);
  }, []);

  const getDate = () => {
    var date = new Date();

    var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    let firstDayMonth = String(firstDay.getMonth() + 1);
    let firstDayDate = String(firstDay.getDate());
    let firstDayYear = String(firstDay.getFullYear());

    let LastDayMonth = String(lastDay.getMonth() + 1);
    let lasttDayDate = String(lastDay.getDate());
    let lastDayYear = String(lastDay.getFullYear());

    if (firstDayMonth.length < 2) firstDayMonth = "0" + firstDayMonth;
    if (LastDayMonth.length < 2) LastDayMonth = "0" + LastDayMonth;

    if (firstDayDate.length < 2) firstDayDate = "0" + firstDayDate;
    if (lasttDayDate.length < 2) lasttDayDate = "0" + lasttDayDate;

    const fromDate = `${firstDayYear}-${firstDayMonth}-${firstDayDate}`;
    const toDate = `${lastDayYear}-${LastDayMonth}-${lasttDayDate}`;

    setFromDates(fromDate);
    setToDates(toDate);
  };

  const loadProblemsTodo = (status) => {
    return instance.post(`ProblemType/get_problems_for_board`).then((res) => {
      if (res.data.res) {
        var result = JSON.parse(res.data.res);
        // setDataTodo(result);
        setData(result);
        // loadProblemsInProgress(2);
      }
    });
  };

  const loadDetailsByAssignId = (assignId) => {
    debugger;
    return instance
      .post(`ProblemType/get_problem_details_for_board/${
        encodeURIComponent(assignId)}`)
      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);
          // setDataTodo(result);
          debugger;
          // setData(result);
          // loadProblemsInProgress(2);
        }
      });
  };

  let id = 0;
  $("#addAccordion").click(() => {
    id++;
    var test =
      "<div class='card'> <div class='card-header'> <a class='card-link' data-toggle='collapse' href='#collapse" +
      id +
      "'>" +
      "Collapsible Group Item " +
      id +
      "</a> </div> <div id='collapse" +
      id +
      "' class = 'collapse' data-parent = '#accordion' ><div class='card-body'> Lorem ipsum dolor sit amet, </div> </div> </div>";
    $(".display").append(test);
  });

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
                          //   setIsDisabled(true);
                          setFromDates(e.target.value);
                        } else {
                          setFromDates(e.target.value);
                          //   setIsDisabled(false);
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
                          //   setIsDisabled(true);
                          setToDates(e.target.value);
                        } else {
                          setToDates(e.target.value);
                          //   setIsDisabled(false);
                        }
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <button
                  type="button"
                  id="search"
                  className="btn btn-info"
                  onClick={() => {
                    if (fromdates !== null && todates == null) {
                      console.log("a");
                    }
                  }}
                  data-toggle="tooltip"
                  data-placement="Search"
                  title="Search"
                  // disabled={isDisabled}
                >
                  <i className="fa fa-search"> </i>
                </button>

                {/* <button
                  type="button"
                  className="btn btn-danger ml-3"
                  // onClick={resetForm}
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i>
                </button> */}
              </div>
            </div>
          </div>
        </div>
        <div className=" row mt-3 d-flex  align-content-center col-md-12 mr-0 ml-0 mb-0">
          {data?.map((dt) => {
            var status =
              dt.Status == 1 ? "Black" : dt.Status == 2 ? "Yellow" : "Red";
            debugger;
            // if (dt.Status == 1) {
            //   setBorderStyle("black");
            // } else if (dt.Status == 2) {
            //   setBorderStyle("yellow");
            // } else {
            //   setBorderStyle("red");
            // }
            debugger;
            return (
              <div
                className="col-md-2 pt-3"
                onClick={() => loadDetailsByAssignId(dt.AssignId)}
              >
                <div
                  className="card"
                  style={{
                    border: "2px solid",
                    borderColor: status,
                    height: "120px",
                  }}
                >
                  <div className="card-body">
                    <p>{console.log(dt)}</p>
                    <h4 className="card-title">{dt.ProblemName}</h4>
                    <h5 className="card-title">{dt.Perimeter}</h5>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className=" row mt-3 d-flex  align-content-center col-md-12 mr-0 ml-0 mb-0">
        {data?.map((dt) => {
          debugger;
          var status =
            dt.Status == 1 ? "Black" : dt.Status == 2 ? "Yellow" : "Red";
          return (
            <div id="accordion" className="col-md-2">
              <div
                className="card"
                style={{
                  border: "2px solid",
                  borderColor: status,
                  // height: "120px",
                }}
              >
                <div className="card-header">
                  <a
                    className="card-link"
                    data-toggle="collapse"
                    href="#collapseOne"
                  >
                    Collapsible Group Item #1
                  </a>
                </div>
                <div id="collapseOne" className="collapse" data-parent="#accordion">
                  <div className="card-body">Lorem ipsum dolor sit amet,</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="display"> </div>

      <button id="addAccordion" type="button">
        Add new accordion
      </button>
    </>
  );
}
export default OpexBoard;
