import React, { useState, useEffect, useContext } from "react";
import "../ProblemCollection&Solution/Solution/Solution.css";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useHistory } from "react-router";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { Button, Modal, Header, Form, Card, Row, Col } from "react-bootstrap";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import _ from "lodash";
import ImageBaseURL from "src/axios/ImageUrl";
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

function OpxBoardMgt() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const paragraphStyle = {
    width: "100%",
    // height: "30px",
    padding: "5px",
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

  const [itemCopy, setItemCopy] = useState();
  const [problemHistory, setProblemHistory] = useState();

  const [problemFoundFromOptions, setProblemFoundFromOptions] = useState([]);
  const [selectedProblemFoundFrom, setSelectedProblemFoundFrom] = useState({
    label: "",
    value: "",
  });
  const [probNoList, setProbNoList] = useState([]);
  const [selectedProbNo, setSelectedProbNo] = useState({
    label: "",
    value: "",
  });

  const [contextMenuShow, setContextMenuShow] = useState(false);
  const [data, setData] = useState([]);
  const [showModalDeadline, setShowModalDeadline] = useState(false);
  const [showModalPriority, setShowModalPriority] = useState(false);

  const [clickCount, setClickCount] = useState(0);
  const [singleClickTimer, setSingleClickTimer] = useState("");
  const [detailsAssignedBy, setDetailsAssignedBy] = useState();
  const [detailsCreationDate, setDetailsCreationDate] = useState();
  const [detailsDeadline, setDetailsDeadline] = useState();
  const [detailsDptName, setDetailsDptName] = useState();
  const [detailsExpectation, setDetailsExpectation] = useState();
  const [detailsPriority, setDetailsPriority] = useState();
  const [detailsResponsiblePriority, setDetailsResponsiblePriority] =
    useState();
  const [detailsResponsibleDeadline, setDetailsResponsibleDeadline] =
    useState();
  const [detailsImgUrl, setDetailsImgUrl] = useState([]);
  const [detailsPerimeter, setDetailsPerimeter] = useState();
  const [detailsProblemType, setDetailsProblemType] = useState();
  const [detailsProblemName, setDetailsProblemName] = useState();
  const [detailsResponsiblePerson, setDetailsResponsiblePerson] = useState();
  const [popupShow, setPopupShow] = useState(false);
  const [completedPopupShow, setCompletedPopupShow] = useState(false);
  const [wayToSolve, setWayToSolve] = useState(null);
  const [guideline, setGuideline] = useState(null);
  const [inprogressResponse, setInprogressResponse] = useState();

  const [show, setShow] = useState(false);

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [responsibleList, setResponsibleList] = useState([]);
  const [selectedResponsibleUser, setSelectedResponsibleUser] = useState({
    label: "",
    value: "",
  });

  const [priorityList, setPriorityList] = useState([]);
  const [selectedPriority, setSelectedPriority] = useState({
    label: "",
    value: "",
  });

  const [departmentData, setDepartmentData] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState({
    label: "",
    value: "",
  });

  const [fromdates, setFromDates] = useState("");
  const [todates, setToDates] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  const [deadline, setDeadline] = useState(null);
  const [myDeadline, setMyDeadline] = useState(null);

  const globalValue = useContext(GlobalValue);
  const [text, setText] = useState("");
  const [clickId, setClickId] = useState();

  const handlePopupClose = () => {
    resetInProgress();
    setPopupShow(false);
    setTimeout(function () {
      $("#search").trigger("click");
    }, 500);
  };
  const handleCompletedPopupClose = () => {
    setTimeout(function () {
      $("#search").trigger("click");
    }, 500);
    setWayToSolve("");
    setCompletedPopupShow(false);
  };

  const handleCloseDeadline = () => {
    setShowModalDeadline(false);
    resetMyDeadline();
    setClickId(null);
  };
  const handleClosePriority = () => {
    setShowModalPriority(false);
    resetPriority();
  };

  const handlePopupShow = () => {
    setPopupShow(true);
  };
  const handleCompletedPopupShow = () => {
    setCompletedPopupShow(true);
  };

  const [state, setState] = useState({
    todo: {
      title: "Problem List",
      items: [],
    },
    "in-progress": {
      title: "In Progress",
      items: [],
    },
    done: {
      title: "Completed",
      items: [],
    },
  });

  const loadProblemFoundFrom = (deptId) => {
    debugger;
    instance
      .post(`Common/get_dropdown_problem_typeByDeptId/${
        encodeURIComponent(deptId)}`)
      .then((res) => {
        console.log(res.data.res);
        debugger;
        setProblemFoundFromOptions(res.data.res);
      });
  };
  const resetInProgress = (e) => {
    //e.preventDefault();
    setUserList([]);
    setSelectedUser({ label: "", value: "" });
    setDeadline("");
    setGuideline("");
    getDate();
    loadUserOptions(0, 0);
    loadResponsibleUserOptions(0, 0);
  };
  const resetCompleted = (e) => {
    //e.preventDefault();
    setWayToSolve("");
  };
  const resetPriority = (e) => {
    //e.preventDefault();
    setSelectedPriority({
      label: "",
      value: "",
    });
  };
  const resetMyDeadline = (e) => {
    //e.preventDefault();
    setDeadline("");
  };

  const loadUserOptions = (id, deptId) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);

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

  const loadResponsibleUserOptions = (id, deptId) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);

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
        setResponsibleList(arr);
      });
  };
  // const LOADPROPLEMOPTIONS = (id) => {
  //   console.log(id);
  //   id === undefined ? (id = "undefined") : (id = id);

  //   return instance.post(`Common/GetDropDownUser/${id}`).then((res) => {
  //     var arr = [];
  //     var result = res.data.res;
  //     result.forEach((element) => {
  //       element.value = element.id;
  //       element.label = element.username;
  //       arr.push(element);
  //     });
  //     setUserList(arr);
  //   });
  // };

  useEffect(() => {
    getDate();

    loadUserOptions(0, 0);
    loadResponsibleUserOptions(0, 0);
    loadProblemFoundFrom(0);
    loadDepartmentOptions();
    loadProblemNoOptions(0);
    setTimeout(function () {
      $("#search").trigger("click");
    }, 500);
    // loadProblemList(parseInt(globalValue.userid), 1, fromdates, todates);
    // loadInProgressList(parseInt(globalValue.userid), 2, fromdates, todates);
    // loadCompletedList(parseInt(globalValue.userid), 3, fromdates, todates);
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

  const resetForm = (e) => {
    e.preventDefault();

    setUserList([]);
    setProblemFoundFromOptions([]);
    setSelectedUser({ label: "", value: "" });
    setSelectedProblemFoundFrom({ label: "", value: "" });
    setResponsibleList([]);
    setSelectedResponsibleUser({ label: "", value: "" });
    loadUserOptions(0, 0);
    loadResponsibleUserOptions(0, 0);
    setSelectedDepartment({ value: "", label: "" });
    setDepartmentData([]);
    loadProblemFoundFrom(0);
    loadDepartmentOptions();

    loadProblemNoOptions([]);
    setSelectedProbNo({ value: "", label: "" });
    loadProblemNoOptions(0);
    loadProblemList(
      // parseInt(globalValue.userid),
      // 1,
      fromdates,
      todates,
      0,
      0,
      0,
      0,
      0
    );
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
        // result.forEach((element) => {
        //   element.value = element.id;
        //   element.label = element.username;
        //   arr.push(element);
        // });
        setProbNoList(result);
      });
  };

  const loadProblemList = (
    fromdates,
    todates,
    problemType,
    userid,
    responsibleId,
    deptId,
    probNo
  ) => {
    debugger;
    setState((prev) => {
      return {
        todo: {
          title: "Problem List",
          items: [],
        },
        "in-progress": {
          title: "In Progress",
          items: [],
        },
        done: {
          title: "Completed",
          items: [],
        },
      };
    });

    return instance
      .post(
        `ProblemType/get_solution_by_status_mgt/${
          encodeURIComponent(fromdates)}/${
            encodeURIComponent(todates)}/${
              encodeURIComponent(problemType)}/${
                encodeURIComponent(userid)}/${
                  encodeURIComponent(responsibleId)}/${
                    encodeURIComponent(deptId)}/${
                      encodeURIComponent(probNo)}`
      )
      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);
          var resultTodo = [];
          var resultInProgress = [];
          var resultDone = [];
          // console.log(resultTodo, resultInProgress, resultDone);
          result.map((rs) => {
            if (rs.Status == 1) {
              resultTodo.push(rs);
            } else if (rs.Status == 2) {
              resultInProgress.push(rs);
            } else if (rs.Status == 3) {
              resultDone.push(rs);
            }
          });
          //setState
          debugger;
          setState((prev) => {
            return {
              ...prev,
              todo: {
                title: "Problem List" + ` - ${resultTodo.length}`,
                items: resultTodo,
              },
            };
          });
          setState((prev) => {
            return {
              ...prev,
              "in-progress": {
                title: "In Progress" + ` - ${resultInProgress.length}`,
                items: resultInProgress,
              },
            };
          });
          setState((prev) => {
            return {
              ...prev,
              done: {
                title: "Completed" + ` - ${resultDone.length}`,
                items: resultDone,
              },
            };
          });
          setShow(false);
        }
      });
  };
  const loadInProgressList = (status, fromdates, todates) => {
    setState((prev) => {
      return {
        todo: {
          title: "Problem List",
          items: [],
        },
        "in-progress": {
          title: "In Progress",
          items: [],
        },
        done: {
          title: "Completed",
          items: [],
        },
      };
    });
    return instance
      .post(
        `ProblemType/get_solution_by_status/${
          encodeURIComponent(status)}/${
            encodeURIComponent(fromdates)}/${
              encodeURIComponent(todates)}`
      )
      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);

          setState((prev) => {
            return {
              ...prev,
              "in-progress": {
                title: "In Progress",
                items: result,
              },
            };
          });
        }
      });
  };
  const loadCompletedList = (status, fromdates, todates) => {
    setState((prev) => {
      return {
        todo: {
          title: "Problem List",
          items: [],
        },
        "in-progress": {
          title: "In Progress",
          items: [],
        },
        done: {
          title: "Completed",
          items: [],
        },
      };
    });
    return instance
      .post(
        `ProblemType/get_solution_by_status/${
          encodeURIComponent(status)}/${
            encodeURIComponent(fromdates)}/${
              encodeURIComponent(todates)}`
      )
      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);

          setState((prev) => {
            return {
              ...prev,
              done: {
                title: "Completed",
                items: result,
              },
            };
          });
        }
      });
  };
  const loadProblemDetails = (Id) => {
    setShow(true);

    return instance
      .post(`ProblemType/get_details_by_problem_assignTableId/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        if (res.data.res) {
          var result = JSON.parse(res.data.res);
          setProblemHistory(result[0].timeline);
          setDetailsAssignedBy(result[0].assignedBy);
          setDetailsCreationDate(result[0].creationDate);
          setDetailsDeadline(result[0].deadline);
          setDetailsDptName(result[0].departmentName);
          setDetailsExpectation(result[0].expectation);
          setDetailsImgUrl(result[0].imageUrl);
          setDetailsPerimeter(result[0].perimeter);
          setDetailsProblemType(result[0].problemType);
          setDetailsProblemName(result[0].problemName);
          setDetailsResponsiblePerson(result[0].responsiblePerson);

          if (parseInt(result[0].Priority) === 1) {
            setDetailsPriority("High");
          } else if (parseInt(result[0].Priority) === 2) {
            setDetailsPriority("Medium");
          } else if (parseInt(result[0].Priority) === 3) {
            setDetailsPriority("Low");
          } else {
            setDetailsPriority("No Priority Set");
          }

          if (parseInt(result[0].PriorityByResponsiblePerson) === 1) {
            setDetailsResponsiblePriority("High");
          } else if (parseInt(result[0].PriorityByResponsiblePerson) === 2) {
            setDetailsResponsiblePriority("Medium");
          } else if (parseInt(result[0].PriorityByResponsiblePerson) === 3) {
            setDetailsResponsiblePriority("Low");
          } else {
            setDetailsResponsiblePriority("No Priority Set");
          }

          setDetailsResponsibleDeadline(result[0].DeadlineByResponsiblePerson);
        }
      });
  };

  const handleDragEnd = ({ destination, source }) => {
    debugger;
    if (!destination) {
      return;
    }

    if (
      destination.index === source.index &&
      destination.droppableId === source.droppableId
    ) {
      return;
    }
    if (
      source.droppableId === "todo" &&
      destination.droppableId === "in-progress"
    ) {
      setTimeout(function () {
        toast.error("You Can't Drag or Drop in Board...!");
      }, 500);
      return;
    }

    if (source.droppableId === "todo" && destination.droppableId === "done") {
      setTimeout(function () {
        toast.error("You Can't Drag or Drop in Board...!");
      }, 500);
      return;
    }
    if (
      source.droppableId === "in-progress" &&
      destination.droppableId === "done"
    ) {
      setTimeout(function () {
        toast.error("You Can't Drag or Drop in Board...!");
      }, 500);
      return;
    }

    if (
      source.droppableId === "in-progress" &&
      destination.droppableId === "todo"
    ) {
      setTimeout(function () {
        toast.error("You Can't Drag or Drop in Board...!");
      }, 500);

      return;
    }

    if (
      source.droppableId === "done" &&
      destination.droppableId === "in-progress"
    ) {
      toast.error("You Can't Drag or Drop in Board...!");
      return;
    }

    if (source.droppableId === "done" && destination.droppableId === "todo") {
      toast.error("You Can't Drag or Drop in Board...!");
      return;
    }

    debugger;
    // Creating a copy of item before removing it from state
    const itemCopy = { ...state[source.droppableId].items[source.index] };
    setItemCopy({ ...state[source.droppableId].items[source.index] });

    setState((prev) => {
      debugger;
      prev = { ...prev };
      // Remove from previous items array
      prev[source.droppableId].items.splice(source.index, 1);

      // Adding to new items array location
      prev[destination.droppableId].items.splice(
        destination.index,
        0,
        itemCopy
      );

      return prev;
    });
  };

  // const addItem = () => {
  //   setState((prev) => {
  //     return {
  //       ...prev,

  //       todo: {
  //         title: "Todo",
  //         items: [
  //           {
  //             id: v4(),
  //             name: text,
  //           },
  //           ...prev.todo.items,
  //         ],
  //       },
  //     };
  //   });

  //   setText("");
  // };
  const postAllData = () => {
    if (selectedUser.value && deadline) {
      var checkMaster = {};
      checkMaster.id = 0;
      // checkMaster.assignId = state["in-progress"].items[0].id;
      checkMaster.assignId = itemCopy?.id;
      checkMaster.problem = "";
      checkMaster.responsiblePersonId = JSON.stringify(selectedUser.value);
      checkMaster.deadlineTime = deadline ? deadline : "";
      // checkMaster.assignPersonId = state["in-progress"].items[0].userId;
      checkMaster.assignPersonId = itemCopy?.userId;
      checkMaster.assignPersonGuideline = guideline ? guideline : "";
      checkMaster.status = 1;
      checkMaster.active = 1;

      const master = { ...checkMaster, ...globalValue };

      instance
        .post(
          "ProblemType/Opx_Solution_InProgress_Insert",
          JSON.stringify(master)
        )
        .then((res) => {
          setInprogressResponse(parseInt(res.data.res));
          toast.success(`Successfully Assigned`);
          setTimeout(function () {
            // backToList();
            handlePopupClose();
          }, 1000);
          loadProblemList(
            //parseInt(globalValue.userid),
            // 1,
            fromdates,
            todates
          );
          //   loadInProgressList(
          //     // parseInt(globalValue.userid),
          //     2,
          //     fromdates,
          //     todates
          //   );
          //   loadCompletedList(
          //     // parseInt(globalValue.userid),
          //     3,
          //     fromdates,
          //     todates
          //   );

          setGuideline("");
          setSelectedUser({ label: "", value: "" });
          setDeadline("");
        });
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };
  const postMyDeadline = () => {
    if (myDeadline) {
      var checkMaster = {};
      checkMaster.id = clickId ? clickId : null;
      checkMaster.myDeadline = myDeadline ? myDeadline : null;

      const master = { ...checkMaster, ...globalValue };

      instance
        .post(
          "ProblemType/Opx_Problem_PriorityDeadlineByAssignedPerson_Update",
          JSON.stringify(master)
        )
        .then((res) => {
          if (clickId) {
            loadProblemDetails(clickId);
          }
          toast.success(`Successfully Saved New Deadline`);
          handleCloseDeadline();
        });
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };
  const postPriority = () => {
    debugger;
    if (selectedPriority.label) {
      var checkMaster = {};
      checkMaster.id = clickId ? clickId : null;
      checkMaster.myPriority = selectedPriority.value
        ? selectedPriority.value
        : null;

      const master = { ...checkMaster, ...globalValue };

      instance
        .post(
          "ProblemType/Opx_Problem_PriorityDeadlineByAssignedPerson_Update",
          JSON.stringify(master)
        )
        .then((res) => {
          toast.success(`Successfully Saved New Priority`);
          if (clickId) {
            loadProblemDetails(clickId);
          }
          handleClosePriority();
        });
    } else {
      toast.error("Please Select All Required Fields...!");
    }
  };

  const updateStatusCompleted = () => {
    var checkMaster = {};
    checkMaster.id = itemCopy?.id;
    // checkMaster.assignId = state.done.items[0].id;
    checkMaster.assignId = itemCopy?.id;
    checkMaster.problem = "";
    checkMaster.wayToSolve = wayToSolve ? wayToSolve : "";
    checkMaster.responsiblePersonId = JSON.stringify(selectedUser.value);
    checkMaster.deadlineTime = deadline ? deadline : "";
    // checkMaster.assignPersonId = state.done.items[0].userId;
    checkMaster.assignPersonId = itemCopy?.userId;
    checkMaster.status = 3;
    checkMaster.active = 1;
    const master = { ...checkMaster, ...globalValue };
    instance
      .post(
        "ProblemType/Opx_Solution_InProgress_Insert",
        JSON.stringify(master)
      )
      .then((res) => {
        if (res) {
          toast.success(`Completed`);
          loadProblemList(
            //parseInt(globalValue.userid),
            // 1,
            fromdates,
            todates
          );
          //   loadInProgressList(
          //     // parseInt(globalValue.userid),
          //     2,
          //     fromdates,
          //     todates
          //   );
          //   loadCompletedList(
          //     // parseInt(globalValue.userid),
          //     3,
          //     fromdates,
          //     todates
          //   );
          setTimeout(function () {
            // backToList();
            handleCompletedPopupClose();
          }, 1000);
          setWayToSolve("");
        } else {
          toast.error("Error...!");
        }
      });
  };

  const closeContextMenu = (e) => {
    $("#contextmenu").hide();
    setContextMenuShow(false);
  };

  const handleDoubleClick = (eY, eX, id) => {
    setClickId(id);
    setPriorityList([
      { label: "High", value: 1 },
      { label: "Medium", value: 2 },
      { label: "Low", value: 3 },
    ]);
    // document.getElementById(id).style.color = "yellow";
    debugger;
    setContextMenuShow(true);

    return $("#contextmenu")
      .css({
        padding: "10px",
        display: "block",
        zIndex: "1000000",
        backgroundColor: "white",
        border: "1px solid Black",
        position: "absolute",
        top: eY + "px",
        left: eX + "px",
      })
      .show();
  };

  const handleClicks = (e, Id, elemClass) => {
    debugger;
    // setContextMenuShow(false);

    var x = document.getElementsByClassName("problemClass"); // Find the elements
    for (var i = 0; i < x.length; i++) {
      x[i].style.color = "white"; // Change the content
      x[i].style.fontSize = "1.3rem"; // Change the content
      x[i].style.fontWeight = "300"; // Change the content
    }

    // if (Id == clickId) {
    // document.getElementsByClassName("problemParaClass").style.color = "white";

    document.getElementById(Id).style.color = "yellow";
    document.getElementById(Id).style.fontSize = "1.6rem";
    // } else {
    //   document.getElementById(Id).style.color = "yellow";
    // }

    // setClickId(Id);

    var ClickCount = clickCount + 1;
    setClickCount(ClickCount);

    if (ClickCount === 1) {
      setSingleClickTimer(
        setTimeout(
          function () {
            setClickCount(0);
            loadProblemDetails(Id);
          }.bind(this),
          300
        )
      );
    }
    //  else if (ClickCount === 2) {
    //   debugger;
    //   clearTimeout(singleClickTimer);
    //   setClickCount(0);

    //   loadProblemDetails(Id);
    //   handleDoubleClick(e.pageY, e.pageX, Id);
    // }
    return;
  };

  // document.addEventListener("click", function (event) {
  //   debugger;
  //   if (event.target.id == "dynamicDiv") {
  //     loadProblemDetails();
  //   }
  // });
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Department:</label>
                  </div>
                  <div className="col-lg-7">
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
                            debugger;
                            onChange(e.label);
                            setSelectedProblemFoundFrom({
                              label: "",
                              value: "",
                            });
                            setProblemFoundFromOptions([]);
                            setSelectedResponsibleUser({
                              label: "",
                              value: "",
                            });

                            setUserList([]);
                            setSelectedUser({ label: "", value: "" });

                            setResponsibleList([]);
                            loadUserOptions(0, e.value);
                            loadProblemFoundFrom(e.value);
                            loadResponsibleUserOptions(0, e.value);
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

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right ">
                      Assigned By:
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
                      name="user"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label pull-right ">
                      Responsible By:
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
                          options={responsibleList ? responsibleList : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedResponsibleUser({
                                label: val.label,
                                value: val.value,
                              })
                              // setIsSubmitDisabled(false)
                            )
                          }
                          onInputChange={(val) => {
                            if (typeof val === "string") {
                              loadResponsibleUserOptions(
                                val,
                                selectedDepartment.value
                                  ? selectedDepartment.value
                                  : 0
                              );
                              //   setisView(false);
                            }
                          }}
                          value={{
                            value: selectedResponsibleUser.value,
                            label: selectedResponsibleUser.label,
                          }}
                        />
                      )}
                      name="user"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Collect From:</label>
                  </div>
                  <div className="col-lg-7">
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

              <div className="form-group col-md-3 pr-5">
                <div className="pull-right">
                  <button
                    type="button"
                    id="search"
                    className="btn btn-info"
                    onClick={() => {
                      if (fromdates !== null && todates == null) {
                        toast.error("Plese Select From Date and To Date");
                      } else if (fromdates == null && todates !== null) {
                        toast.error("Plese Select FromDate and To Date");
                      } else {
                        debugger;
                        loadProblemList(
                          // parseInt(globalValue.userid),
                          // 1,
                          fromdates,
                          todates,
                          selectedProblemFoundFrom.value
                            ? selectedProblemFoundFrom.value
                            : 0,
                          selectedUser.value ? selectedUser.value : 0,
                          selectedResponsibleUser.value
                            ? selectedResponsibleUser.value
                            : 0,
                          selectedDepartment.value
                            ? selectedDepartment.value
                            : 0,
                          selectedProbNo.label ? selectedProbNo.label : 0
                        );
                        //   loadInProgressList(
                        //     // parseInt(globalValue.userid),
                        //     2,
                        //     fromdates,
                        //     todates
                        //   );
                        //   loadCompletedList(
                        //     // parseInt(globalValue.userid),
                        //     3,
                        //     fromdates,
                        //     todates
                        //   );
                      }
                    }}
                    data-toggle="tooltip"
                    data-placement="Search"
                    title="Search"
                    // disabled={isDisabled}
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    type="reset"
                    onClick={resetForm}
                    className="btn btn-danger"
                    data-toggle="tooltip"
                    data-placement="Reset"
                    title="Reset"
                  >
                    Reset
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
        </div>
      </div>
      <>
        <div className="AppSolution">
          {/* <div>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)}/>
        <button onClick={addItem}>Add</button>
      </div> */}
          {contextMenuShow == true ? (
            <div id="contextmenu" style={{ display: "none" }}>
              <div className="form-horizontal">
                <button
                  id="x"
                  onClick={closeContextMenu}
                  style={{
                    position: "relative",
                    display: "block",
                    backgroundColor: "white",
                    border: "none",
                    float: "right",
                    color: "red",
                    top: "-10px",
                    right: "-10px",
                  }}
                >
                  X
                </button>

                <ul style={{ padding: "0" }}>
                  <li
                    onClick={() => {
                      setShowModalDeadline(true);
                      // handleProperties();
                      $("#contextmenu").hide();
                    }}
                    style={{ listStyleType: "none" }}
                  >
                    <button
                      style={{ border: "none", backgroundColor: "white" }}
                    >
                      <i
                        className="fa fa-calendar"
                        aria-hidden="true"
                        style={{ color: "blue" }}
                      ></i>{" "}
                      Set My Deadline
                    </button>
                  </li>

                  <li
                    style={{ listStyleType: "none" }}
                    onClick={() => {
                      setShowModalPriority(true);
                      // handleProperties();
                      $("#contextmenu").hide();
                    }}
                  >
                    <button
                      style={{ border: "none", backgroundColor: "white" }}
                    >
                      <inprogressResponse
                        className="fa fa-list"
                        aria-hidden="true"
                        style={{ color: "green" }}
                      ></inprogressResponse>{" "}
                      Set Priority
                    </button>
                  </li>

                  <li
                    style={{ color: "red", listStyleType: "none" }}
                    onClick={closeContextMenu}
                  >
                    <button
                      style={{ border: "none", backgroundColor: "white" }}
                    >
                      <i
                        className="fa fa-window-close"
                        aria-hidden="true"
                        style={{ color: "red" }}
                      ></i>{" "}
                      Close
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : null}
          <DragDropContext onDragEnd={handleDragEnd}>
            {_.map(state, (data, key) => {
              return (
                <div
                  key={key}
                  className={"column"}
                  style={{ overflowY: "scroll", height: "56vh" }}
                >
                  <h3>
                    <b>{data.title}</b>
                  </h3>
                  <>
                    <Droppable droppableId={key}>
                      {(provided, snapshot) => {
                        return (
                          <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className={"droppable-col"}
                          >
                            {data.items.map((el, index) => {
                              // debugger;
                              return (
                                <Draggable
                                  key={el.id}
                                  index={index}
                                  draggableId={el.id}
                                  onClick={() => console.log(el.id)}
                                >
                                  {(provided, snapshot) => {
                                    return (
                                      <div
                                        styles={{
                                          position: "relative",
                                        }}
                                        id={el.deadLineClass}
                                        className={`item ${
                                          snapshot.isDragging && "dragging"
                                        }`}
                                        onClick={
                                          (() => console.log(el.id),
                                          () => {
                                            console.log(
                                              data,
                                              key,
                                              el,
                                              index,
                                              provided.droppableProps
                                            );
                                          },
                                          (e) =>
                                            handleClicks(
                                              e,
                                              parseInt(el.id),
                                              el.deadLineClass
                                            ))
                                        }
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                      >
                                        <span id={el.id} class={"problemClass"}>
                                          {el.name}
                                        </span>
                                      </div>
                                    );
                                  }}
                                </Draggable>
                              );
                            })}

                            {provided.placeholder}
                          </div>
                        );
                      }}
                    </Droppable>
                  </>
                </div>
              );
            })}
          </DragDropContext>
        </div>
      </>

      {show == true && (
        <div className="card mt-5">
          <div>
            <div className="card-body" style={{ paddingTop: "5px" }}>
              <div className="row">
                <div className="form-row col-md-8 mt-5">
                  <div className="card-body">
                    <Table
                      // striped
                      bordered
                      hover
                      variant="light"
                      className="newClass"
                    >
                      <thead>
                        <tr>
                          <th width="100px"></th>
                          <th width="200px"></th>
                          <th width="100px"></th>
                          <th width="200px"></th>
                        </tr>
                      </thead>
                      <tbody id="tableId">
                        <tr>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: "500",
                            }}
                          >
                            Problem
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsProblemName}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Perimeter
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsPerimeter}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Problem Type
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsProblemType}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Department
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsDptName}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            {" "}
                            Assigned By
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsAssignedBy}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Responsible
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsResponsiblePerson}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            {/* Creation Date */}
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {/* {detailsCreationDate} */}
                          </td>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            Priority
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsPriority}
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: "500",
                            }}
                          >
                            Expectation
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsExpectation}
                          </td>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              color: "red",
                              fontWeight: "500",
                            }}
                          >
                            Deadline
                          </td>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              color: "red",
                              fontWeight: "500",
                            }}
                          >
                            {detailsDeadline}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontSize: "1.5rem", fontWeight: "500" }}>
                            {" "}
                            Priority By Responsible
                          </td>
                          <td style={{ fontSize: "1.5rem" }}>
                            {detailsResponsiblePriority}
                          </td>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              color: "red",
                              fontWeight: "500",
                            }}
                          >
                            Deadline By Responsible
                          </td>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              color: "red",
                              fontWeight: "500",
                            }}
                          >
                            {detailsResponsibleDeadline}
                          </td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              fontSize: "1.5rem",
                              fontWeight: "500",
                              textAlign: "center",
                              color: "black",
                            }}
                            colSpan="4"
                          >
                            {" "}
                            Problem History :{" "}
                            {problemHistory ? problemHistory : ""}
                          </td>
                          {/* <td style={{ fontSize: "1.5rem" }}>
                            
                          </td> */}
                        </tr>
                      </tbody>
                    </Table>
                    {/* <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Problem :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsProblemName}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Perimeter :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsPerimeter}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Problem Type:
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsProblemType}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Department :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsDptName}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group ">
                          <label className="col-md-3 control-label p-1">
                            Assigned By:
                          </label>
                          <div className="col-md-6 ">
                            <p style={paragraphStyle}>{detailsAssignedBy}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Responsible :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>
                              {detailsResponsiblePerson}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Creation Date:
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsCreationDate}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label text-danger p-1">
                            Deadline :
                          </label>
                          <div className="col-md-6 text-danger">
                            <p style={paragraphStyle}>{detailsDeadline}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Expectation :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsExpectation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Priority :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>{detailsPriority}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Deadline By Responsible :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>
                              {detailsResponsibleDeadline}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-6">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-3 control-label p-1">
                            Priority By Responsible :
                          </label>
                          <div className="col-md-6">
                            <p style={paragraphStyle}>
                              {detailsResponsiblePriority}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>{" "} */}
                  </div>
                </div>

                <div className="form-row col-md-4">
                  <div className="form-group col-md-12">
                    <div className="form-horizontal">
                      <div className="form-horizontal form-group">
                        <label className="col-md-12 control-label text-center display-3">
                          Problem Images
                        </label>
                        <div className="col-md-12 mt-5">
                          {/* {detailsImgUrl
                            ? detailsImgUrl.map((img) => {
                                var imgsrc =
                                  ImageBaseURL +
                                  "ProblemImages/" +
                                  img.imageURL;
                                debugger;
                                <>
                                  <img
                                    style={{ width: "150px", height: "150px" }}
                                    src={img ? imgsrc : defaultImageSrc}
                                    // src={
                                    //   detailsImgUrl
                                    //     ? ImageBaseURL +
                                    //       "ProblemImages/" +
                                    //       detailsImgUrl.imageURL
                                    //     : defaultImageSrc
                                    // }
                                  />
                                  ;
                                </>;
                              })
                            : null} */}
                          {detailsImgUrl && detailsImgUrl
                            ? detailsImgUrl.map((pic, index) => (
                                <>
                                  <img
                                    style={{
                                      width: "50%",
                                      height: "200px",
                                      padding: "5px",
                                    }}
                                    src={
                                      ImageBaseURL +
                                      "ProblemImages/" +
                                      pic?.imageURL
                                    }
                                  />
                                </>
                              ))
                            : null}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-3 control-label ">Image :</label>
                    <div className="col-md-6">
                      <input
                        readOnly
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        min="0"
                        // step="1"
                        ref={register({ required: true })}
                        name="detailsImgUrl"
                        value={detailsImgUrl}
                        onChange={(e) => {
                          // setPerimeter(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Popup Show */}
      <Modal
        // style={{width: "90vh"}}
        show={popupShow}
        onHide={handlePopupClose}
        size="lg"
        backdrop="static"
        // keyboard={false}
        // dialogClassName="my-modal"
      >
        <Modal.Header>
          <Modal.Title style={{ fontSize: "3rem" }}>In Progress</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <>
            <ToastLoad />

            <div>
              <div
                className="card-body"
                //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row ">
                  <div className="form-group col-md-12 bg-warning">
                    <div className="row">
                      <div className="col-lg-3 text-right">
                        <label className="control-label "></label>
                      </div>
                      <div className="col-lg-6">
                        <h3 className="font-weight-bold p-2">
                          Your Deadline: {itemCopy?.deadline} (y/m/d)
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-12">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-3 control-label required">
                          Guideline:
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
                            value={guideline}
                            onChange={(e) => {
                              setGuideline(e.target.value);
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
                          Assign To:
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
                          name="user"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Deadline Meet:{" "}
                        </label>
                      </div>
                      <div className="col-lg-6">
                        <input
                          type="date"
                          style={inputStyle}
                          name="deadline"
                          id="deadline"
                          value={deadline}
                          onChange={(e) => {
                            debugger;
                            if (
                              e.target.value < itemCopy?.today ||
                              e.target.value > itemCopy?.deadline
                            ) {
                              toast.error(
                                "Deadline can't be greater than previous deadline or can't be less than today...!"
                              );
                              setDeadline("");
                            } else {
                              setDeadline(e.target.value);
                            }
                          }}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-8 justify-content-end mt-5">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button className="btn btn-primary" onClick={postAllData}>
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Save
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetInProgress}
                      >
                        <i className="fa fa-repeat "> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handlePopupClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Completed Popup Show */}
      <Modal
        // style={{width: "90vh"}}
        show={completedPopupShow}
        onHide={handleCompletedPopupClose}
        size="lg"
        backdrop="static"
        // keyboard={false}
        // dialogClassName="my-modal"
      >
        <Modal.Header>
          <Modal.Title style={{ fontSize: "3rem" }}>Completed</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <>
            <ToastLoad />

            <div>
              <div
                className="card-body"
                //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <div className="form-row ">
                  <div className="form-group col-md-12">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-3 control-label required">
                          Way To Solve:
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
                            value={wayToSolve}
                            onChange={(e) => {
                              setWayToSolve(e.target.value);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-8 justify-content-end mt-5">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={updateStatusCompleted}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Done
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetCompleted}
                      >
                        <i className="fa fa-repeat "> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="danger" onClick={handleCompletedPopupClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Deadline Modal  */}
      <Modal
        // dialogClassName="my-modal"
        show={showModalDeadline}
        onHide={() => handleCloseDeadline()}
        backdrop="static"
        keyboard={false}
        size="sm-down"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-calendar"
              aria-hidden="true"
              style={{ color: "blue" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; My Deadline
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div
              className="card-body"
              //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row ">
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-3 text-right">
                      <label className="control-label required">
                        My Deadline :{" "}
                      </label>
                    </div>
                    <div className="col-lg-6">
                      <input
                        type="date"
                        style={inputStyle}
                        name="myDeadline"
                        id="myDeadline"
                        value={myDeadline}
                        onChange={(e) => {
                          // debugger;
                          // if (
                          //   e.target.value < itemCopy?.today ||
                          //   e.target.value > itemCopy?.deadline
                          // ) {
                          //   toast.error(
                          //     "Deadline can't be greater than previous deadline or can't be less than today...!"
                          //   );
                          //   setDeadline("");
                          // } else {
                          //   setDeadline(e.target.value);
                          // }
                          setMyDeadline(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-8 justify-content-center mt-5">
                  <div className="text-center" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postMyDeadline}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Save
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={resetMyDeadline}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={() => handleCloseDeadline()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Priority */}
      <Modal
        size="sm-down"
        // dialogClassName="my-modal"
        show={showModalPriority}
        onHide={() => handleClosePriority()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <i
              className="fa fa-list"
              aria-hidden="true"
              style={{ color: "blue" }}
            ></i>{" "}
            &nbsp;&nbsp;&nbsp;&nbsp; My Priority
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div
              className="card-body"
              //style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row ">
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-3 text-right">
                      <label className="control-label pull-right required">
                        My Priority:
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
                                width: 400,
                              }),
                            }}
                            // getOptionLabel={(e) => e.username}
                            // getOptionValue={(e) => e.id}
                            options={priorityList ? priorityList : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedPriority({
                                  label: val.label,
                                  value: val.value,
                                })
                                // setIsSubmitDisabled(false)
                              )
                            }
                            // onInputChange={(val) => {
                            //   if (typeof val === "string") {
                            //     loadUserOptions(val);
                            //     //   setisView(false);
                            //   }
                            // }}
                            value={{
                              value: selectedPriority.value,
                              label: selectedPriority.label,
                            }}
                          />
                        )}
                        name="user"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-12 justify-content-center mt-5">
                  <div className="text-center" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-primary" onClick={postPriority}>
                      {" "}
                      <i className="fa fa-floppy-o "></i>
                      Save
                    </button>
                    <button className="btn btn-danger" onClick={resetPriority}>
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button Button variant="danger" onClick={() => handleClosePriority()}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
export default OpxBoardMgt;
