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

function WeeklyProjectionEntry() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
  });
  const [IsShow, setIsShow] = useState(false);
  const [weeklyProjectionData, setWeeklyProjectionData] = useState([]);
  const [headerData, setHeaderData] = useState([]);
  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });

  const [company, setCompany] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyer, setBuyer] = useState([]);

  const [tableData, setTableData] = useState([]);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompany(res.data.res));
  };
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };
  const getYear = () => {
    instance.post("Common/GetYear").then((res) => {
      setYear(res.data.res);
      var data = res.data.res;
      var date = new Date().toLocaleString("en-us", {
        month: "long",
        year: "numeric",
        day: "numeric",
      });

      data.forEach((element) => {
        if (element.label === date.split(" ")[2]) {
          setSelectedYear(element);
        }
      });
    });
  };
  const getMonth = () => {
    instance.post("Common/GetMonth").then((res) => {
      setMonth(res.data.res);
      var data = res.data.res;
      var date = new Date().toLocaleString("en-us", {
        month: "long",
        year: "numeric",
        day: "numeric",
      });

      data.forEach((element) => {
        if (element.label === date.split(" ")[0]) {
          setSelectedMonth(element);
        }
      });
    });
  };

  const inputStyle = {
    width: "100%",
    // height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    height: "30px",
    fontSize: "12px",
  };

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    getYear();
    getMonth();
  }, []);
  const getTableData = () => {
    var InitailArgument = {
      yearId: selectedYear.value.toString(),
      monthId: selectedMonth.value.toString(),
      buyerId: selectedBuyer.value.toString(),
      companyId: selectedCompany.value.toString(),
    };
    debugger;
    instance
      .post(
        "ProductionPlanning/GetAll?buyerId=" +
        InitailArgument.buyerId +
        "&companyId=" +
        InitailArgument.companyId +
        "&yearId=" +
        InitailArgument.yearId +
        "&monthId=" +
        InitailArgument.monthId
      )
      .then((res) => {
        setTableData(res.data.res);
        setIsShow(true);
      });
    setTimeout(function () {
      console.clear();
    }, 1000);
  };

  const postTableData = () => {
    debugger;
    var temp = {};
    tableData.forEach((element, idx) => {
      console.log(element);
      temp = {
        id: element.id,
        companyId: selectedCompany.value,
        buyerId: selectedBuyer.value,
        year: selectedYear.value,
        monthId: selectedMonth.value,
        weekNo: element.weekNo,
        confirm: element.confirm,
        projection: element.projection,
        active: 1,
        ...globalValue,
      };

      debugger;
      instance.post("ProductionPlanning/AddUpdate", temp).then((res) => {
        if (idx === tableData.length - 1) {
          toast.success("Successfully saved!!!");
        }
      });
    });
  };

  const onInputChange = (name, data, e) => {
    tableData.forEach((element) => {
      if (parseInt(element.weekNo) === parseInt(data.weekNo)) {
        element[name] = parseFloat(e.target.value);
      }
      setTableData(tableData);
    });
  };

  const clickHandler = () => {
    if (
      selectedYear.value &&
      selectedMonth.value &&
      selectedCompany.value &&
      selectedBuyer.value
    ) {
      getTableData();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const onSubmit = () => {
    postTableData();
    setIsShow(false);
    resetButton();
  };

  const resetButton = () => {
    setTableData(null);
    setSelectedBuyer([]);
    setSelectedCompany([]);
    setIsShow(false);
    getYear();
    getMonth();
  };

  const resetForm = () => {
    setTableData(null);
    setIsShow(false);
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div className="col-md-2">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4  control-label required">Year :</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={year ? year : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedYear(
                            {
                              label: val.label,
                              value: val.value,
                            },
                            resetForm(),
                            setTableData(null),
                            setSelectedMonth([]),
                            setSelectedBuyer([]),
                            setSelectedCompany([])
                          )
                        )
                      }
                      value={{
                        label: selectedYear.label,
                        value: selectedYear.value,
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
              <label className="col-md-5 control-label required">Month :</label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={month ? month : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedMonth(
                            {
                              label: val.label,
                              value: val.value,
                            },
                            resetForm(),
                            setTableData(null),
                            setSelectedBuyer([]),
                            setSelectedCompany([])
                          )
                        )
                      }
                      value={{
                        label: selectedMonth.label,
                        value: selectedMonth.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-3  control-label required">
                Buyer :
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={buyer ? buyer : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          setSelectedBuyer(
                            {
                              label: val.label,
                              value: val.value,
                            },
                            resetForm(),
                            setTableData(null),
                            setSelectedCompany([])
                          )
                        )
                      }
                      value={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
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
              <label className="col-md-5  control-label required">
                Company :
              </label>
              <div className="col-md-7 ">
                <Controller
                  control={control}
                  name="buyerId"
                  render={({ onChange, value, label, name, ref }) => (
                    <Select
                      classNamePrefix="select"
                      cacheOptions
                      defaultOptions
                      styles={{
                        // Fixes the overlapping problem of the component
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      getOptionLabel={(e) => e.label}
                      getOptionValue={(e) => e.value}
                      options={company ? company : []}
                      onChange={(val) =>
                        onChange(
                          (val.value, val.label),
                          resetForm(),
                          setTableData(null),
                          setSelectedCompany({
                            label: val.label,
                            value: val.value,
                          })
                        )
                      }
                      value={{
                        label: selectedCompany.label,
                        value: selectedCompany.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <button
            type="button"
            className="btn btn-info"
            onClick={clickHandler}
            title="Search"
          >
            <i className="fa fa-search"></i>
          </button>
        </div>
      </div>
      <hr></hr>
      {/* start table section */}
      {IsShow === true && tableData.length > 0 && tableData ? (
        <Fragment>
          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
            <div style={{ width: "80%", height: "100%", overflow: "auto" }}>
              <table className="table table-bordered table-hover">
                <thead>
                  <tr style={{ textAlign: "center" }}>
                    {tableData &&
                      tableData.map((element, idx) => (
                        <th
                          key={idx + 1}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            backgroundColor: "rgb(85 118 218 / 86%)",
                            color: "white",
                          }}
                          colSpan="2"
                        >
                          <h5>
                            {" "}
                            <b>Week - {element.weekNo}</b>
                          </h5>
                        </th>
                      ))}
                  </tr>

                  <tr style={{ textAlign: "center" }}>
                    {tableData && 
                      tableData.map((element, idx) => (
                        <>
                          <th
                            key={idx + 2}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "rgba(60, 141, 188)",
                            }}
                          >
                            <h5>
                              {" "}
                              <b> Confirm</b>
                            </h5>
                          </th>

                          <th
                            key={idx + 3}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                              backgroundColor: "#590082bf",
                              color: "white",
                            }}
                          >
                            <h5>
                              {" "}
                              <b> Projection</b>
                            </h5>
                          </th>
                        </>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ textAlign: "center" }}>
                    {tableData &&
                      tableData.map((element, idx) => (
                        <>
                          <td
                            key={idx + 9}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <input
                              style={inputStyle}
                              name="confirm"
                              type="number"
                              defaultValue={element.confirm}
                              onChange={(e) =>
                                onInputChange("confirm", element, e)
                              }
                            />
                          </td>
                          <td
                            key={idx + 10}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <input
                              style={inputStyle}
                              name="projection"
                              type="number"
                              defaultValue={element.projection}
                              onChange={(e) =>
                                onInputChange("projection", element, e)
                              }
                            />
                          </td>
                        </>
                      ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="row form-group">
              <div className="col-lg-10">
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
                      className="btn btn-danger"
                      onClick={resetButton}
                      data-toggle="tooltip"
                      data-placement="Reset"
                      title="Reset"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </form>
          {/* end table section */}
        </Fragment>
      ) : null}
    </div>
  );
}

export default WeeklyProjectionEntry;
