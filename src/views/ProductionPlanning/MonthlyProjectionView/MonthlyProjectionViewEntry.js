import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import Select from "react-select";
import { Date } from "core-js";
import _ from "lodash";
import { forEach } from "lodash";
require("../MonthlyProjection/MonthlyProjectionEntry.css");

function MonthlyProjectionEntry() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
  });
  const [IsShow, setIsShow] = useState(true);
  const [fromMonth, setFromMonth] = useState();
  const [toMonth, setToMonth] = useState();
  const [isExpand, setIsExpand] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tableFooterData, setTableFooterData] = useState(null);
  const [hourOption, setHourOption] = useState([
    { label: 1, value: 1 },
    { label: 2, value: 2 },
    { label: 3, value: 3 },
    { label: 4, value: 4 },
    { label: 5, value: 5 },
    { label: 6, value: 6 },
    { label: 7, value: 7 },
    { label: 8, value: 8 },
    { label: 9, value: 9 },
    { label: 10, value: 10 },
    { label: 11, value: 11 },
    { label: 12, value: 12 },
    { label: 13, value: 13 },
    { label: 14, value: 14 },
    { label: 15, value: 15 },
    { label: 16, value: 16 },
    { label: 17, value: 17 },
    { label: 18, value: 18 },
    { label: 19, value: 19 },
    { label: 20, value: 20 },
    { label: 21, value: 21 },
    { label: 22, value: 22 },
    { label: 23, value: 23 },
    { label: 24, value: 24 },
  ]);
  const [selectedHour, setSelectedHour] = useState({ label: "", value: 0 });
  const inputStyle = {
    width: "100%",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    height: "30px",
    fontSize: "12px",
  };

  //MonthName
  const onInputChange = (name, data, e) => {
    var BuyerId = data.TableId.split("/")[0];
    var MonthSl = data.TableId.split("/")[1];
    var Year = data.TableId.split("/")[2];
    if (name === "confirm") {
      tableData.forEach((element) => {
        if (parseInt(element.Id) === parseInt(BuyerId)) {
          element.Calender.forEach((elem) => {
            if (
              parseInt(elem.MonthSL) === parseInt(MonthSl) &&
              parseInt(elem.Year) === parseInt(Year)
            ) {
              elem.Confirm = isNaN(parseFloat(e.target.value))
                ? null
                : parseFloat(e.target.value);
            }
          });
        }
      });
    } else if (name === "projection") {
      tableData.forEach((element) => {
        if (parseInt(element.Id) === parseInt(BuyerId)) {
          element.Calender.forEach((elem) => {
            if (
              parseInt(elem.MonthSL) === parseInt(MonthSl) &&
              parseInt(elem.Year) === parseInt(Year)
            ) {
              elem.Projection = isNaN(parseFloat(e.target.value))
                ? null
                : parseFloat(e.target.value);
            }
          });
        }
      });
    } else if (name === "waiting") {
      tableData.forEach((element) => {
        if (parseInt(element.Id) === parseInt(BuyerId)) {
          element.Calender.forEach((elem) => {
            if (
              parseInt(elem.MonthSL) === parseInt(MonthSl) &&
              parseInt(elem.Year) === parseInt(Year)
            ) {
              elem.Waiting = isNaN(parseFloat(e.target.value))
                ? null
                : parseFloat(e.target.value);
            }
          });
        }
      });
    } else if (name === "WorkingHour") {
      tableData.forEach((element) => {
        debugger;
        if (parseInt(element.Id) === parseInt(BuyerId)) {
          element.Calender.forEach((elem) => {
            if (
              parseInt(elem.MonthSL) === parseInt(MonthSl) &&
              parseInt(elem.Year) === parseInt(Year)
            ) {
              elem.WorkingHour = isNaN(parseFloat(e.target.value))
                ? null
                : parseFloat(e.target.value);
              if (
                (isNaN(parseFloat(e.target.value))
                  ? null
                  : parseFloat(e.target.value)) > 0
              ) {
                elem.Count += 1;
              }
            }
          });
        }
      });
    }
    setTableData((f) => [...tableData]);
    var array = [];
    tableData.forEach((element) => {
      // element.Calender.forEach((elem) => {
      element.Calender.reduce(function (res, value) {
        if (!res[value.MonthName]) {
          res[value.MonthName] = {
            MonthName: value.MonthName,
            Confirm: 0,
            Waiting: 0,
            Projection: 0,
            WorkingHour: 0,
            Total: 0,
            Count: 0,
            SL: parseInt(value.SL),
            WAConfirm: 0,
            WAWaiting: 0,
            WAProjection: 0,
          };
          array.push(res[value.MonthName]);
        }
        if (value.WorkingHour > 0 && value.WorkingHour) {
          res[value.MonthName].Count += 1;
        }
        var x = (res[value.MonthName].Confirm += value.Confirm);
        var z = (res[value.MonthName].Waiting += value.Waiting);
        var y = (res[value.MonthName].Projection += value.Projection);
        var p = (res[value.MonthName].WorkingHour += value.WorkingHour);
        var tt = (res[value.MonthName].WAConfirm +=
          value.Confirm * value.WorkingHour);
        var ttt = (res[value.MonthName].WAWaiting +=
          value.Waiting * value.WorkingHour);
        var tttt = (res[value.MonthName].WAProjection +=
          value.Projection * value.WorkingHour);
        res[value.MonthName].Total = x + z + y;
        return res;
      }, {});
      // });
    });
    var arrayResult = [];
    array.reduce(function (res, value) {
      if (!res[value.MonthName]) {
        res[value.MonthName] = {
          MonthName: value.MonthName,
          Confirm: 0,
          Waiting: 0,
          Projection: 0,
          WorkingHour: 0,
          Total: 0,
          Count: 0,
          SL: parseInt(value.SL),
          WAConfirm: 0,
          WAWaiting: 0,
          WAProjection: 0,
        };
        arrayResult.push(res[value.MonthName]);
      }
      if (value.WorkingHour > 0 && value.WorkingHour) {
        res[value.MonthName].Count += 1;
      }
      res[value.MonthName].Confirm += value.Confirm;
      res[value.MonthName].Waiting += value.Waiting;
      res[value.MonthName].Projection += value.Projection;
      res[value.MonthName].WorkingHour += value.WorkingHour;
      res[value.MonthName].Total += value.Total;
      res[value.MonthName].WAConfirm += value.WAConfirm;
      res[value.MonthName].WAWaiting += value.WAWaiting;
      res[value.MonthName].WAProjection += value.WAProjection;

      return res;
    }, {});
    //setTableFooterData(arrayResult);
    setTableFooterData((f) => [...arrayResult]);

    console.log(arrayResult, "here");
  };

  const dateFunction = () => {
    var date = new Date();
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    if (month < 10) {
      month = "0" + month.toString();
    } else {
      month = month;
    }
    setFromMonth(year.toString() + "-" + month.toString());
    setToMonth((year + 1).toString() + "-" + month.toString());
  };

  const getTableData = () => {
    setIsShow(true);
    debugger;
    var date = new Date();
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    if (month < 10) {
      month = "0" + month.toString();
    } else {
      month = month;
    }
    var fromMonths = fromMonth
      ? fromMonth + "-" + "01"
      : year.toString() + "-" + month.toString() + "-" + "01";
    var toMonths = toMonth
      ? toMonth + "-" + "01"
      : (year + 1).toString() + "-" + month.toString() + "-" + "01";
    instance
      .post(
        `ProductionPlanning/get_all_by_Monthly/${encodeURIComponent(
          fromMonths
        )}/${encodeURIComponent(toMonths)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setTableData((f) => null);
        var array = [];

        // console.log(result);

        result.forEach((element) => {
          // element.Calender.forEach((elem) => {
          element.Calender.reduce(function (res, value) {
            if (!res[value.MonthName]) {
              res[value.MonthName] = {
                MonthName: value.MonthName,
                Confirm: 0,
                Waiting: 0,
                Projection: 0,
                WorkingHour: 0,
                Count: 0,
                SL: parseInt(value.SL),
                WAConfirm: 0,
                WAWaiting: 0,
                WAProjection: 0,
              };
              array.push(res[value.MonthName]);
            }
            if (value.WorkingHour > 0 && value.WorkingHour) {
              res[value.MonthName].Count += 1;
            }
            res[value.MonthName].Confirm += value.Confirm;
            res[value.MonthName].Waiting += value.Waiting;
            res[value.MonthName].Projection += value.Projection;
            res[value.MonthName].WorkingHour += value.WorkingHour;
            res[value.MonthName].WAConfirm += value.Confirm * value.WorkingHour;
            res[value.MonthName].WAWaiting += value.Waiting * value.WorkingHour;
            res[value.MonthName].WAProjection +=
              value.Projection * value.WorkingHour;

            return res;
          }, {});
          // });
        });
        var arrayResult = [];
        array.reduce(function (res, value) {
          if (!res[value.MonthName]) {
            res[value.MonthName] = {
              MonthName: value.MonthName,
              Confirm: 0,
              Waiting: 0,
              Projection: 0,
              WorkingHour: 0,
              Total: 0,
              Count: 0,
              SL: parseInt(value.SL),
              WAConfirm: 0,
              WAWaiting: 0,
              WAProjection: 0,
            };
            arrayResult.push(res[value.MonthName]);
          }
          if (value.WorkingHour > 0 && value.WorkingHour) {
            res[value.MonthName].Count += 1;
          }
          // res[value.MonthName].Confirm += value.Confirm;
          // res[value.MonthName].Projection += value.Projection;
          var x = (res[value.MonthName].Confirm += value.Confirm);
          var z = (res[value.MonthName].Waiting += value.Waiting);
          var y = (res[value.MonthName].Projection += value.Projection);
          var p = (res[value.MonthName].WorkingHour += value.WorkingHour);
          var tttt = (res[value.MonthName].WAConfirm += value.WAConfirm);
          var ttttt = (res[value.MonthName].WAWaiting += value.WAWaiting);
          var tttttt = (res[value.MonthName].WAProjection +=
            value.WAProjection);
          res[value.MonthName].Total = x + z + y;
          return res;
        }, {});

        setTableFooterData(arrayResult);
        setTableData(result);
      });
  };

  const postTableData = () => {
    debugger;
    var filteredData = [];
    tableData.forEach((element) => {
      element.Calender.forEach((elem) => {
        console.log(elem);
        if (
          elem.Projection == 0 ||
          elem.Projection ||
          elem.Confirm ||
          elem.Confirm == 0 ||
          elem.Waiting ||
          elem.Waiting == 0 ||
          elem.WorkingHour == 0 ||
          elem.WorkingHour
        )
          filteredData.push({
            id: elem.Id,
            year: elem.Year,
            monthId: elem.Month,
            buyerId: element.Id,
            confirm: elem.Confirm,
            waiting: elem.Waiting,
            projection: elem.Projection,
            WorkingHour: elem.WorkingHour,
            active: 1,
          });
      });
    });

    console.log(filteredData);
    filteredData.forEach((element) => {
      var mainData = { ...element, ...globalValue };
      console.log(mainData);
      instance
        .post("ProductionPlanning/AddUpdateMonthlyProjection", mainData)
        .then((res) => {
          console.log(res.data.res);
        });
    });
    toast.success("Successfully Saved");
  };
  const onSubmit = () => {
    postTableData();
    setIsShow(false);
    // resetButton();
  };

  useEffect(() => {
    // const reloadCount = localStorage.getItem("MonthlyProjection");
    // if (reloadCount < 1) {
    //   localStorage.setItem("MonthlyProjection", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("MonthlyProjection");
    // }

    dateFunction();
    getTableData();
  }, []);

  const resetButton = () => {};

  const resetForm = () => {};

  // function getRandomColor() {
  //   var letters = "0123456789ABCDEF";
  //   var color = "#";
  //   for (var i = 0; i < 6; i++) {
  //     color += letters[Math.floor(Math.random() * 16)];
  //   }
  //   return color;
  // }

  const groupedData = _.groupBy(tableData, "TeamLeader");
  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5 control-label required">
                From Month :
              </label>
              <div className="col-md-7 ">
                <input
                  style={inputStyle}
                  required
                  className="form-control input"
                  autoComplete="false"
                  name="fromdate"
                  type="month"
                  defaultValue={fromMonth}
                  onChange={(e) => {
                    debugger;
                    // var month = e.target.value;
                    setFromMonth(e.target.value);
                  }}
                  placeholder="Expiration Date (MM / YY)"
                  min={"2018-03"}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5 control-label required">
                To Month :
              </label>
              <div className="col-md-7 ">
                <input
                  required
                  style={inputStyle}
                  className="form-control input"
                  autoComplete="false"
                  name="todate"
                  type="month"
                  defaultValue={toMonth}
                  onChange={(e) => {
                    setToMonth(e.target.value);
                  }}
                  placeholder="Expiration Date (MM / YY)"
                  min={"2018-03"}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5 control-label">Hour :</label>
              <div className="col-md-7">
                <Controller
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={hourOption}
                      onChange={(e) => {
                        setSelectedHour({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedHour.value,
                        label: selectedHour.label,
                      }}
                    />
                  )}
                  name="buyerid"
                  control={control}
                  ref={register({ required: true })}
                  // isDisabled={data.length>0}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <button
            type="button"
            style={{ borderRadius: "4px" }}
            className="btn btn-info"
            onClick={getTableData}
            title="Search"
          >
            <i className="fa fa-search"></i>
          </button>
        </div>
      </div>
      <hr></hr>
      {/* start table section */}
      {/* start table section */}
      {IsShow === true && tableData ? (
        <Fragment>
          <div
            style={{
              marginLeft: "0px",
              width: "85.5vw",
              height: "auto",
              overflow: "scroll",
              // border: "1px solid black",
            }}
            className="fixTableHead"
          >
            <table
              className=" table-bordered table-hover mytablex"
              id="confProj_table"
            >
              <thead
                style={{
                  position: "sticky",
                  top: 0,
                  borderTop: "1px solid #911191",
                }}
              >
                <tr
                  style={{
                    textAlign: "center",
                    zIndex: "999",
                    position: "sticky",
                  }}
                  key={0}
                >
                  {tableData[0] && isExpand ? (
                    <th
                      className={`sticky-col ${
                        isExpand ? "first-col-expanded" : "first-col-collapsed"
                      }`}
                      key={0}
                      rowSpan="4"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        backgroundColor: "rgb(1 149 134)",

                        // position: "sticky",
                        top: "0px !important",
                        zIndex: 999,
                      }}
                    >
                      <h5 className="lineclass">
                        {" "}
                        <b
                          style={{
                            color: "white",
                            whiteSpace: "nowrap !important",
                          }}
                        >
                          Team Leader
                        </b>
                      </h5>
                    </th>
                  ) : null}
                </tr>

                <tr
                  style={{
                    textAlign: "center",
                    zIndex: "999",
                    position: "sticky",
                  }}
                  key={1}
                >
                  {tableData[0] ? (
                    <th
                      className={`sticky-col ${
                        isExpand
                          ? "second-col-expanded"
                          : "second-col-collapsed"
                      }`}
                      key={1}
                      rowSpan="3"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        backgroundColor: "rgb(1 149 134)",
                        top: "0px !important",
                        zIndex: 999,
                      }}
                    >
                      <div className="row align-items-center">
                        <button
                          onClick={() => setIsExpand(!isExpand)}
                          style={{
                            marginLeft: "15px",
                            marginRight: "5px",
                            fontSize: "10px",
                            border: "none",
                            background: "transparent",
                          }}
                        >
                          <i
                            className={`fa text-white ${
                              isExpand ? "fa-chevron-left" : "fa-chevron-right"
                            }`}
                          />
                        </button>
                        <h5 className="lineclass">
                          <b
                            style={{
                              color: "white",
                              whiteSpace: "nowrap !important",
                            }}
                          >
                            Buyer Name
                          </b>
                        </h5>
                      </div>
                    </th>
                  ) : null}
                </tr>
                <tr style={{ textAlign: "center" }} key={2}>
                  {tableData[0] &&
                    tableData[0].Calender.map((element, idx) => {
                      return (
                        <th
                          key={idx + 1}
                          colSpan="4"
                          style={{
                            backgroundColor: "#336699",
                          }}
                        >
                          <h5>
                            {" "}
                            <b style={{ color: "white" }}>
                              {element.MonthName}
                            </b>
                          </h5>
                        </th>
                      );
                    })}
                </tr>
                <tr style={{ textAlign: "center", width: "100%" }} key={3}>
                  {tableData[0] &&
                    tableData[0].Calender.map((element, idx) => {
                      return (
                        <>
                          <th
                            key={idx + 300}
                            style={{
                              backgroundColor: "green",
                            }}
                          >
                            <b
                              style={{
                                color: "white",
                                fontSize: "9px",
                              }}
                            >
                              Conf
                            </b>
                          </th>
                          <th
                            key={idx + 300}
                            style={{
                              backgroundColor: "#3c8dbc",
                            }}
                          >
                            {" "}
                            <b
                              style={{
                                color: "white",
                                fontSize: "9px",
                              }}
                            >
                              Wait-PO
                            </b>
                          </th>
                          <th
                            key={idx + 300}
                            style={{
                              backgroundColor: "red",
                            }}
                          >
                            {" "}
                            <b
                              style={{
                                color: "white",
                                fontSize: "9px",
                              }}
                            >
                              Proj
                            </b>
                          </th>
                          <th
                            key={idx + 300}
                            style={{
                              backgroundColor: "black",
                            }}
                          >
                            {" "}
                            <b
                              style={{
                                color: "white",
                                fontSize: "9px",
                              }}
                            >
                              W.H
                            </b>
                          </th>
                        </>
                      );
                    })}
                </tr>
              </thead>
              <tbody>
                {Object.entries(groupedData).map(([teamLeader, buyers]) => {
                  return buyers.map((element, buyerIdx) => (
                    <tr
                      key={teamLeader + "-" + buyerIdx}
                      style={{ textAlign: "center", marginBottom: "5px" }}
                    >
                      {buyerIdx === 0 && isExpand && (
                        <td
                          className={`sticky-col ${
                            isExpand
                              ? "first-col-expanded"
                              : "first-col-collapsed"
                          }`}
                          rowSpan={buyers.length}
                          style={{
                            textAlign: "center",
                            verticalAlign: "middle",
                            backgroundColor: "#088F8F",
                            color: "white",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "13px",
                              fontWeight: "bold",
                              // whiteSpace: "nowrap",
                            }}
                          >
                            {teamLeader == ("null" || "undefined")
                              ? ""
                              : teamLeader}
                          </span>
                        </td>
                      )}
                      <td
                        className={`sticky-col ${
                          isExpand
                            ? "second-col-expanded"
                            : "second-col-collapsed"
                        }`}
                        style={{
                          textAlign: "center",
                          verticalAlign: "middle",
                          backgroundColor: "#5F9EA0",
                          color: "white",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {element.BuyerName}
                        </span>
                      </td>

                      {element.Calender.map((elem, id) => (
                        <React.Fragment key={id}>
                          <td
                            style={{
                              padding: "0px",
                              margin: "0px",
                              width: "1.94vw",
                              textAlign: "center",
                              borderRight: "1px solid black",
                              color: "green",
                            }}
                          >
                            <input
                              className="input-outline"
                              id={elem.TableId}
                              style={{
                                border: "none",
                                height: "20px",
                                width: "1.94vw",
                                fontSize: "16px",
                                fontWeight: "bold",
                                textAlign: "right",
                              }}
                              name="confirm"
                              type="number"
                              defaultValue={elem.Confirm}
                              onChange={(e) =>
                                onInputChange("confirm", elem, e)
                              }
                            />
                          </td>
                          {/* Waiting */}
                          <td
                            style={{
                              padding: "0px",
                              margin: "0px",
                              width: "1.94vw",
                              textAlign: "center",
                              borderRight: "1px solid black",
                              color: "#3c8dbc",
                            }}
                          >
                            <input
                              className="input-outline"
                              id={elem.TableId}
                              style={{
                                border: "none",
                                height: "20px",
                                width: "1.94vw",
                                fontSize: "16px",
                                fontWeight: "bold",
                                textAlign: "center",
                              }}
                              name="waiting"
                              type="number"
                              defaultValue={elem.Waiting}
                              onChange={(e) =>
                                onInputChange("waiting", elem, e)
                              }
                            />
                          </td>
                          {/* Projection */}
                          <td
                            style={{
                              padding: "0px",
                              margin: "0px",
                              width: "1.94vw",
                              textAlign: "center",
                              borderRight: "1px solid black",
                              color: "red",
                            }}
                          >
                            <input
                              className="input-outline"
                              id={elem.TableId}
                              style={{
                                border: "none",
                                height: "20px",
                                width: "1.94vw",
                                fontSize: "16px",
                                fontWeight: "bold",
                                textAlign: "center",
                              }}
                              name="projection"
                              type="number"
                              defaultValue={elem.Projection}
                              onChange={(e) =>
                                onInputChange("projection", elem, e)
                              }
                            />
                          </td>
                          {/* Working Hour */}
                          <td
                            style={{
                              padding: "0px",
                              margin: "0px",
                              width: "1.94vw",
                              textAlign: "center",
                              borderRight: "2px solid blue",
                              color: "black",
                            }}
                          >
                            <input
                              className="input-outline"
                              id={elem.TableId}
                              style={{
                                border: "none",
                                height: "20px",
                                width: "1.94vw",
                                fontSize: "12px",
                                fontWeight: "bold",
                                textAlign: "left",
                              }}
                              name="WorkingHour"
                              type="number"
                              step="any"
                              defaultValue={elem.WorkingHour}
                              onChange={(e) =>
                                onInputChange("WorkingHour", elem, e)
                              }
                            />
                          </td>
                        </React.Fragment>
                      ))}
                    </tr>
                  ));
                })}
              </tbody>
              <tbody>
                <tr
                  style={{
                    textAlign: "center",
                    marginBottom: "5px",
                  }}
                  key={200}
                >
                  <td
                    className="sticky-col first-col"
                    key={200 + 200}
                    colSpan={isExpand ? "2" : "1"}
                    style={{
                      textAlign: "center",
                      verticalAlign: "middle",
                      width: "6vw",
                      backgroundColor: "rgb(0 93 159)",
                      color: "white",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "bold",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Total Line
                    </span>
                  </td>

                  {tableFooterData.map((elem, id) => {
                    return (
                      <>
                        <td
                          style={{
                            fontWeight: "700",
                            fontSize: "17px",
                            color: "white",
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(22 80 167)",
                            width: "50%",
                          }}
                        >
                          <span>{elem.Confirm}</span>
                        </td>

                        <td
                          style={{
                            fontWeight: "700",
                            fontSize: "17px",
                            color: "white",
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(22 80 167)",
                            width: "50%",
                          }}
                        >
                          <span>{elem.Waiting}</span>
                        </td>
                        <td
                          style={{
                            fontWeight: "700",
                            fontSize: "17px",
                            color: "white",
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(22 80 167)",
                            width: "50%",
                          }}
                        >
                          <span>{elem.Projection}</span>
                        </td>
                        <td
                          style={{
                            fontWeight: "700",
                            fontSize: "17px",
                            color: "white",
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(22 80 167)",
                            width: "50%",
                          }}
                        >
                          <span>
                            {elem.Count > 0
                              ? (
                                  (elem.WAConfirm +
                                    elem.WAProjection +
                                    elem.WAWaiting) /
                                  (elem.Confirm +
                                    elem.Projection +
                                    elem.Waiting)
                                ).toFixed(2)
                              : 0}
                          </span>
                        </td>
                      </>
                    );
                  })}
                </tr>
              </tbody>
              <tbody>
                <tr
                  style={{
                    textAlign: "center",
                    marginBottom: "5px",
                  }}
                  key={200}
                >
                  <td
                    className="sticky-col first-col"
                    key={200 + 200}
                    colSpan={isExpand ? "2" : "1"}
                    style={{
                      textAlign: "center",
                      verticalAlign: "middle",
                      width: "60px",
                      backgroundColor: "rgb(1 149 134)",
                      color: "white",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: "bold",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Grand Total
                    </span>
                  </td>

                  {tableFooterData.map((elem, id) => {
                    return (
                      <>
                        <td
                          colSpan={"4"}
                          style={{
                            fontWeight: "700",
                            fontSize: "17px",
                            color: "white",
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "#24c3b3",
                            width: "50%",
                          }}
                        >
                          <span>{elem.Total}</span>
                        </td>
                      </>
                    );
                  })}
                </tr>
              </tbody>
              {parseInt(selectedHour.value) > 0 && (
                <tbody>
                  <tr
                    style={{
                      textAlign: "center",
                      marginBottom: "5px",
                    }}
                    key={200}
                  >
                    <td
                      className="sticky-col first-col"
                      key={200 + 200}
                      colSpan={isExpand ? "2" : "1"}
                      style={{
                        textAlign: "center",
                        verticalAlign: "middle",
                        width: "60px",
                        backgroundColor: "rgb(1 149 134)",
                        color: "white",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: "bold",
                          whiteSpace: "nowrap",
                          color: "blue",
                        }}
                      >
                        Total By {selectedHour.value} Hour
                      </span>
                    </td>

                    {tableFooterData.map((elem, id) => {
                      return (
                        <>
                          <td
                            colSpan={"4"}
                            style={{
                              fontWeight: "700",
                              fontSize: "17px",
                              color: "white",
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#24c3b3",
                              width: "50%",
                            }}
                          >
                            <span>
                              {elem.Total && selectedHour.value
                                ? Math.round(
                                    (elem.Total *
                                      (
                                        (elem.WAConfirm +
                                          elem.WAProjection +
                                          elem.WAWaiting) /
                                        (elem.Confirm +
                                          elem.Projection +
                                          elem.Waiting)
                                      ).toFixed(2)) /
                                      parseInt(selectedHour.value)
                                  )
                                : 0}
                            </span>
                          </td>
                        </>
                      );
                    })}
                  </tr>
                </tbody>
              )}
            </table>
          </div>
          <div className="row form-group">
            <div className="col-lg-10">
              <ul className="list-inline m-0 pull-right">
                {/* <li className="list-inline-item">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Save"
                    >
                      <i className="fa fa-floppy-o"></i> Save
                    </button>
                  </li> */}
                {/* <li className="list-inline-item">
                    <button
                      type="reset"
                      className="btn btn-danger"
                      onClick={resetButton}
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </li> */}
              </ul>
            </div>
          </div>
          {/* end table section */}
        </Fragment>
      ) : null}
    </div>
  );
}

export default MonthlyProjectionEntry;
