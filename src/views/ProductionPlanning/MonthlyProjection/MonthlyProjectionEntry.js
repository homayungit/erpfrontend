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
import { Button, Modal } from "react-bootstrap";
import { forEach, set } from "lodash";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import _ from "lodash";
require("../MonthlyProjection/MonthlyProjectionEntry.css");
function MonthlyProjectionEntry() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [monthOption, setMonthOption] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({ label: "", value: "" });
  const [weekOption, setWeekOption] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState({ label: "", value: "" });
  const [IsShow, setIsShow] = useState(true);
  const [IsShowCompare, setIsShowCompare] = useState(true);
  const [fromMonth, setFromMonth] = useState();
  const [toMonth, setToMonth] = useState();
  const [fromdate, setFromDate] = useState(null);
  const [tableData, setTableData] = useState(null);
  const [isModalShow, setIsModalShow] = useState(false);
  const [tableFooterData, setTableFooterData] = useState(null);
  const [tableDataCompare, setTableDataCompare] = useState(null);
  const [isExpand, setIsExpand] = useState(false);
  const [tableFooterDataCompare, setTableFooterDataCompare] = useState(null);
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
  const [viewLog, setViewLog] = useState(null);
  const [viewLogHistory, setViewLogHistory] = useState(null);
  const inputStyle = {
    width: "100%",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    height: "30px",
    fontSize: "12px",
  };
  const handleCloseModal = () => {
    setIsModalShow(false);
  };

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
  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
    },
    {
      title: "BuyerName",
      field: "BuyerName",
      width: "200px",
    },
    {
      title: "Year",
      field: "Year",
      width: "50px",
    },
    {
      title: "Month",
      field: "Month",
      width: "100px",
    },
    {
      title: "Status",
      field: "Status",
      width: "50px",
    },
    {
      title: "Confirm",
      field: "Confirm",
      width: "50px",
    },
    {
      title: "Waiting",
      field: "Waiting",
      width: "50px",
    },
    {
      title: "Projection",
      field: "Projection",
      width: "50px",
    },
    {
      title: "WorkingHour",
      field: "WorkingHour",
      width: "50px",
    },

    {
      title: "Change On",
      field: "CreatedOn",
      width: "150px",
    },
    {
      title: "Change by ",
      field: "Employee",
      width: "150px",
      paddingRight: "15px",
    },
  ];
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
        console.log(arrayResult, "arrayResult");
        setTableData(result);
      });
  };

  const getTableDataCompare = () => {
    setTableDataCompare(null);
    if (fromdate) {
      setIsShowCompare(true);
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
          `ProductionPlanning/get_all_by_Compare/${encodeURIComponent(
            fromMonths
          )}/${encodeURIComponent(toMonths)}/${encodeURIComponent(fromdate)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          debugger;
          setTableDataCompare((f) => null);
          var array = [];

          // console.log(result);

          result?.forEach((element) => {
            // element.Calender.forEach((elem) => {
            element.Calender?.reduce(function (res, value) {
              if (!res[value.MonthName]) {
                res[value.MonthName] = {
                  MonthName: value.MonthName,
                  Confirm: 0,
                  Waiting: 0,
                  Projection: 0,
                  WorkingHour: 0,
                  Count: 0,
                  SL: parseInt(value.SL),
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
            res[value.MonthName].Total = x + z + y;
            return res;
          }, {});

          setTableFooterDataCompare(arrayResult);
          setTableDataCompare(result);
        });
    } else {
      toast.error("Please Select Compare Date...!!!");
    }
  };

  const getTableDataCompareBuyerWise = () => {
    setTableDataCompare(null);
    if (selectedWeek.value) {
      setIsShowCompare(true);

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
          `ProductionPlanning/get_all_by_Compare_BuyerWise/${encodeURIComponent(
            fromMonths
          )}/${encodeURIComponent(toMonths)}/${encodeURIComponent(
            selectedWeek.value
          )}/${encodeURIComponent(selectedBuyer.value)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          setTableDataCompare((f) => null);
          var array = [];

          // console.log(result);

          result?.forEach((element) => {
            // element.Calender.forEach((elem) => {
            element.Calender?.reduce(function (res, value) {
              if (!res[value.MonthName]) {
                res[value.MonthName] = {
                  MonthName: value.MonthName,
                  Confirm: 0,
                  Waiting: 0,
                  Projection: 0,
                  WorkingHour: 0,
                  Count: 0,
                  SL: parseInt(value.SL),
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
            res[value.MonthName].Total = x + z + y;
            return res;
          }, {});

          setTableFooterDataCompare(arrayResult);
          setTableDataCompare(result);
        });
    } else {
      toast.error("Please Select all mandatory fields...!!!");
    }
  };

  const postTableData = () => {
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
  const handleSubmitData = () => {
    postTableData();
    setIsShow(false);
    setIsShowCompare(false);
    setTableDataCompare(null);
    setTableFooterDataCompare(null);
    reset({ fromdate: "" });
    setFromDate(null);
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
    GetBuyer();
  }, []);

  const GetBuyer = () => {
    return instance
      .post("ProductionPlanning/get_all_proj_buyer")
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setBuyerOption(result);
      });
  };
  const loadYearOptions = (buyerid) => {
    return instance
      .post(`ProductionPlanning/get_all_proj_buyer_wise_Year/${buyerid}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setYearOption(result);
      });
  };
  const loadMonthOptions = (buyerid, year) => {
    return instance
      .post(
        `ProductionPlanning/get_all_proj_buyer_wise_Year_month/${buyerid}/${year}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setMonthOption(result);
      });
  };
  const loadweekOptions = (buyerid, year, month) => {
    return instance
      .post(
        `ProductionPlanning/get_all_proj_buyer_wise_Year_month_week/${buyerid}/${year}/${month}`
      )
      .then((res) => {
        var result = JSON.parse(res.data.res);
        setWeekOption(result);
      });
  };

  const handleViewLog = () => {
    var buyerid = selectedBuyer.value;
    var year = selectedYear.value;
    var month = selectedMonth.value;
    if (buyerid && year && month) {
      return instance
        .post(
          `ProductionPlanning/get_change_history/${buyerid}/${year}/${month}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result.length > 0) {
            setViewLogHistory(null);
            setViewLog(result);
            setIsModalShow(true);
          } else {
            toast.error("No Data Found...!!!");
          }
        });
    } else {
      toast.error("Please Select Buyer, Year and Month...!!!");
    }
  };

  const handleViewLogHistory = () => {
    var buyerid = selectedBuyer.value;
    var year = selectedYear.value;
    var month = selectedMonth.label;
    if (buyerid && year && month) {
      return instance
        .post(`ProductionPlanning/get_log_history/${buyerid}/${year}/${month}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result.length > 0) {
            setViewLog(null);
            setViewLogHistory(result);
            setIsModalShow(true);
          } else {
            toast.error("No Data Found...!!!");
          }
        });
    } else {
      toast.error("Please Select Buyer, Year and Month...!!!");
    }
  };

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
        <div className="col-md-1">
          <button
            type="button"
            className="btn btn-info"
            onClick={getTableData}
            title="Search"
          >
            <i className="fa fa-search"></i>
          </button>
        </div>
        <div className="col-md-2">
          <button
            type="button"
            className="btn btn-primary pull-right"
            data-toggle="tooltip"
            data-placement="top"
            title="Save"
            onClick={handleSubmitData}
          >
            <i className="fa fa-floppy-o"></i> Save
          </button>
        </div>
      </div>
      <hr></hr>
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
              // id="confProj_table"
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
                        top: "0px !important",
                        zIndex: 999,
                      }}
                    >
                      <h5 className="lineclass">
                        {" "}
                        <b
                          style={{
                            paddingLeft: "2px",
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
                              paddingLeft: "2px",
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
                            paddingLeft: "2px",
                            fontSize: "13px",
                            fontWeight: "bold",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {element.BuyerName}
                        </span>
                      </td>

                      {/* Calender cells */}
                      {element.Calender.map((elem, id) => (
                        <React.Fragment key={id}>
                          {/* Confirm */}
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
          <hr></hr>
          <div className="row">
            <div className="col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5 control-label required">
                    Compare Date:
                  </label>
                  <div className="col-md-7 ">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      defaultValue={fromdate}
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <button
                type="button"
                className="btn btn-info"
                onClick={getTableDataCompare}
                title="Search"
              >
                <i className="fa fa-search"></i> Search
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={(e) => {
                  setIsShowCompare(false);
                  setTableDataCompare(null);
                  setTableFooterDataCompare(null);
                  reset({ fromdate: "" });
                  setFromDate(null);
                }}
                title="Reset"
              >
                <i className="fa fa-repeat"></i> Reset
              </button>
            </div>
            <div className="col-md-3">
              <h1> OR</h1>
            </div>
          </div>
          <hr></hr>
          <div className="row">
            <div className="col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5 control-label required">
                    Buyer:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="buyer"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setYearOption([]);
                            setSelectedYear({ label: "", value: "" });
                            loadYearOptions(e.value);

                            setSelectedMonth({ label: "", value: "" });
                            setMonthOption([]);
                            setSelectedWeek({ label: "", value: "" });
                            setWeekOption([]);
                            setTableDataCompare(null);
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-5 control-label required">
                    Year:
                  </label>
                  <div className="col-md-7 ">
                    <Controller
                      control={control}
                      name="Year"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={yearOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedYear({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedMonth({ label: "", value: "" });
                            setMonthOption([]);
                            setSelectedWeek({ label: "", value: "" });
                            setWeekOption([]);
                            loadMonthOptions(selectedBuyer.value, e.value);
                            setTableDataCompare(null);
                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedYear.value,
                            label: selectedYear.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 ">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-3 control-label required">
                    Month:
                  </label>
                  <div className="col-md-5 ">
                    <Controller
                      control={control}
                      name="Month"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={monthOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedMonth({
                              label: e.label,
                              value: e.value,
                            });
                            setSelectedWeek({ label: "", value: "" });
                            setWeekOption([]);
                            loadweekOptions(
                              selectedBuyer.value,
                              selectedYear.value,
                              e.value
                            );
                            setTableDataCompare(null);
                            // loadYearOptions(e.value);
                            //setStyleOption([]);
                            //setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedMonth.value,
                            label: selectedMonth.label,
                          }}
                        />
                      )}
                    />
                  </div>
                  <div className="col-md-4 ">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleViewLog}
                    >
                      {" "}
                      Log
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleViewLogHistory}
                    >
                      {" "}
                      Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-2 control-label required">
                    Week:
                  </label>
                  <div className="col-md-10 ">
                    <Controller
                      control={control}
                      name="Week"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          options={weekOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedWeek({
                              label: e.label,
                              value: e.value,
                            });
                            setTableDataCompare(null);
                          }}
                          value={{
                            value: selectedWeek.value,
                            label: selectedWeek.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-2">
              <button
                type="button"
                className="btn btn-info"
                onClick={getTableDataCompareBuyerWise}
                title="Search"
              >
                <i className="fa fa-search"></i>
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={(e) => {
                  setIsShowCompare(false);
                  setTableDataCompare(null);
                  setTableFooterDataCompare(null);

                  setSelectedBuyer({ label: "", value: "" });
                  setSelectedYear({ label: "", value: "" });
                  setYearOption([]);
                  setSelectedMonth({ label: "", value: "" });
                  setMonthOption([]);
                  setSelectedWeek({ label: "", value: "" });
                  setWeekOption([]);
                }}
                title="Reset"
              >
                <i className="fa fa-repeat"></i>
              </button>
            </div>
          </div>
          {/* end table section */}
        </Fragment>
      ) : null}
      <hr></hr>

      {/* start table section */}
      {IsShowCompare === true && tableDataCompare ? (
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
              // id="confProj_table"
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
                  {tableData[0] ? (
                    <th
                      className="sticky-col first-col"
                      key={0}
                      rowSpan="4"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        backgroundColor: "rgb(1 149 134)",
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
                  {tableDataCompare[0] ? (
                    <th
                      className="sticky-col second-col"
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
                    </th>
                  ) : null}
                </tr>
                <tr style={{ textAlign: "center" }} key={2}>
                  {tableDataCompare[0] &&
                    tableDataCompare[0].Calender.map((element, idx) => {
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
                  {tableDataCompare[0] &&
                    tableDataCompare[0].Calender.map((element, idx) => {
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
                {tableDataCompare &&
                  tableDataCompare?.map((element, idx) => {
                    return (
                      <tr
                        style={{
                          textAlign: "center",
                          marginBottom: "5px",
                        }}
                        key={idx}
                      >
                        <td
                          className="sticky-col first-col"
                          key={idx + 100}
                          style={{
                            textAlign: "center",
                            verticalAlign: "middle",
                            width: "6vw",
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
                            {element.TeamLeader}
                          </span>
                        </td>
                        <td
                          className="sticky-col second-col"
                          key={idx + 200}
                          style={{
                            textAlign: "center",
                            verticalAlign: "middle",
                            width: "6vw",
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

                        {element?.Calender?.map((elem, id) => {
                          return (
                            <>
                              {/* confirm  */}
                              <td
                                style={{
                                  padding: "0px",
                                  margin: "0px",
                                  width: "1.94vw",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  // backgroundColor: "green",
                                  // backgroundColor: "#d8ebd8",
                                  borderRight: "1px solid  black",
                                  color: "green",
                                }}
                              >
                                <input
                                  className="input-outline"
                                  id={elem.TableId}
                                  style={{
                                    // border: "1px solid #00800096",
                                    border: "none",
                                    // backgroundColor: "#ebedef",
                                    // borderRadius: "0.25rem",
                                    // borderRadius: "0.25rem",
                                    height: "20px",

                                    width: "1.94vw",
                                    fontSize: "16px",
                                    fontWeight: "bold",
                                    textAlign: "right",
                                  }}
                                  name="confirm"
                                  type="number"
                                  defaultValue={elem.Confirm}
                                  disabled
                                />
                              </td>
                              {/* Waiting  */}
                              <td
                                style={{
                                  padding: "0px",
                                  margin: "0px",
                                  width: "1.94vw",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  // backgroundColor: "rgb(237 204 204)",
                                  // width: "50%",
                                  borderRight: "1px solid  black",
                                  // padding: "5px",
                                  color: "#3c8dbc",
                                }}
                              >
                                <input
                                  className="input-outline"
                                  id={elem.TableId}
                                  style={{
                                    height: "20px",
                                    width: "1.94vw",
                                    // border: "1px solid #ff00008c",
                                    border: "none",

                                    // borderRadius: "0.25rem",
                                    // borderRadius: "0.25rem",
                                    fontSize: "16px",
                                    fontWeight: "bold",
                                    textAlign: "center",
                                  }}
                                  name="waiting"
                                  type="number"
                                  defaultValue={elem.Waiting}
                                  disabled
                                />
                              </td>
                              {/* Projection */}
                              <td
                                style={{
                                  padding: "0px",
                                  margin: "0px",
                                  width: "1.94vw",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  // backgroundColor: "rgb(237 204 204)",
                                  // width: "50%",
                                  borderRight: "1px solid  black",
                                  // padding: "5px",
                                  color: "red",
                                }}
                              >
                                <input
                                  className="input-outline"
                                  id={elem.TableId}
                                  style={{
                                    height: "20px",
                                    width: "1.94vw",
                                    // border: "1px solid #ff00008c",
                                    border: "none",

                                    // borderRadius: "0.25rem",
                                    // borderRadius: "0.25rem",
                                    fontSize: "16px",
                                    fontWeight: "bold",
                                    textAlign: "center",
                                  }}
                                  name="projection"
                                  type="number"
                                  defaultValue={elem.Projection}
                                  disabled
                                />
                              </td>
                              {/* W.H */}
                              <td
                                style={{
                                  padding: "0px",
                                  margin: "0px",
                                  width: "1.94vw",
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  // backgroundColor: "rgb(237 204 204)",
                                  // width: "50%",
                                  borderRight: "2px solid  blue",
                                  // padding: "5px",
                                  color: "black",
                                }}
                              >
                                <input
                                  className="input-outline"
                                  id={elem.TableId}
                                  style={{
                                    height: "20px",
                                    width: "1.94vw",
                                    // border: "1px solid #ff00008c",
                                    border: "none",

                                    // borderRadius: "0.25rem",
                                    // borderRadius: "0.25rem",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                    textAlign: "left",
                                  }}
                                  name="WorkingHour"
                                  type="number"
                                  step="any"
                                  defaultValue={elem.WorkingHour}
                                  disabled
                                />
                              </td>
                            </>
                          );
                        })}
                      </tr>
                    );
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
                    colSpan="2"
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

                  {tableFooterDataCompare.map((elem, id) => {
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
                              ? (elem.WorkingHour / elem.Count).toFixed(2)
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
                    colSpan="2"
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

                  {tableFooterDataCompare.map((elem, id) => {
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
            </table>
          </div>

          {/* end table section */}
        </Fragment>
      ) : null}

      <Modal
        size="xl"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Change history</Modal.Title>
        </Modal.Header>
        {viewLog && viewLog.length > 0 && (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={viewLog}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  localization={{
                    toolbar: {
                      exportCSVName: "Export Excel",
                      exportPDFName: "Export PDF",
                    },
                  }}
                  options={{
                    filtering: true,
                    selection: false,
                    showTitle: false,
                    toolbar: false,
                    search: false,
                    paging: false,

                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,

                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      backgroundColor: "#05AABE",
                      color: "#fff",
                      height: 25,
                      width: 5,
                      padding: 2,
                      textAlign: "center",
                    },
                    rowStyle: {
                      // fontSize: "13px",
                      // border: "none",
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "600px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  // editable={{
                  //   onRowDelete: (deleteData) =>
                  //     new Promise((resolve, reject) => {
                  //       setTimeout(() => {
                  //         handleRowDelete(deleteData, resolve);
                  //         resolve();
                  //       }, 700);
                  //     }),
                  // }}
                />
              </Grid>
            </Grid>
          </div>
        )}

        {viewLogHistory && viewLogHistory.length > 0 && (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns}
                  title={"Detail List"}
                  icons={tableIcons}
                  data={viewLogHistory}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    overflowX: "auto",
                    textOverflow: "ellipsis",
                  }}
                  localization={{
                    toolbar: {
                      exportCSVName: "Export Excel",
                      exportPDFName: "Export PDF",
                    },
                  }}
                  options={{
                    filtering: true,
                    selection: false,
                    showTitle: false,
                    toolbar: false,
                    search: false,
                    paging: false,

                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      color: "#fff",
                      height: 10,

                      fontSize: "12px",
                      textAlign: "center",
                    },
                    cellStyle: {
                      backgroundColor: "#05AABE",
                      color: "#fff",
                      height: 25,
                      width: 5,
                      padding: 2,
                      textAlign: "center",
                    },
                    rowStyle: {
                      // fontSize: "13px",
                      // border: "none",
                      height: 25,
                      padding: 2,
                    },
                    width: "600px",
                    maxBodyHeight: "600px",
                    overflowY: "inherit",
                    overflowX: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                  // editable={{
                  //   onRowDelete: (deleteData) =>
                  //     new Promise((resolve, reject) => {
                  //       setTimeout(() => {
                  //         handleRowDelete(deleteData, resolve);
                  //         resolve();
                  //       }, 700);
                  //     }),
                  // }}
                />
              </Grid>
            </Grid>
          </div>
        )}

        <Modal.Body closeButton></Modal.Body>

        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default MonthlyProjectionEntry;
