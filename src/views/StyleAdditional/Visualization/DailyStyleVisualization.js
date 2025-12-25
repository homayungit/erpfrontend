import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DataVisualization from "./DataVisualization";
import { Row, Col, Form } from "react-bootstrap";
import { Table, Container } from "react-bootstrap";
import "./Table.css";
import * as XLSX from "xlsx"; // Import the xlsx library

function DailyStyleVisualization() {
  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    todate: Yup.string().required("Please Select"),
    // todate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [isShow, setIsShow] = useState(false);

  const [company, setCompanyValue] = useState(null);
  const [selectedCompany, setSelecteCompany] = useState({
    label: "",
    value: "",
  });

  const [floor, setFloor] = useState(null);
  const [selectedFloor, setSelecteFloor] = useState({
    label: "",
    value: "",
  });

  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);

  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);
  const [week, setWeek] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [buyer, setBuyer] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [section, setSection] = useState([]);
  const [selectedSection, setSelectedSection] = useState({
    label: "",
    value: "",
  });

  var Year = "";
  var Month = "";
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyer(res.data.res));
  };

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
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
          handlemonth(element.label);
          setSelectedYear({ value: element.value, label: element.label });
        }
      });
    });
  };

  const handlemonth = (Year) => {
    instance.post("Common/GetMonth").then((res) => {
      setMonth(res.data.res);
      var data = res.data.res;
      var date = new Date().toLocaleString("en-us", {
        month: "long",
        year: "numeric",
        day: "numeric",
      });

      data.forEach((element, idx) => {
        if (element.label === date.split(" ")[0]) {
          Month = element.label;
          setSelectedMonth({ value: element.value, label: element.label });
          if (Year && Month) {
            instance
              .post(
                `Common/getWeek/${encodeURIComponent(
                  Year
                )}/${encodeURIComponent(Month)}`
              )
              .then((res) => setWeek(res.data.res));
          }
        }
      });
    });
  };

  const handleWeek = (month) => {
    if (selectedYear.label && selectedMonth.label) {
      instance
        .post(
          `Common/getWeek/${encodeURIComponent(
            selectedYear.label
          )}/${encodeURIComponent(month.label)}`
        )
        .then((res) => setWeek(res.data.res));
    }
  };

  const resetForm = (e) => {
    e.preventDefault();
    setFormData([]);
    setFilteredData([]);
    setShowForm(false);
    setSelecteCompany({ label: "", value: "" });
    setSelecteFloor({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeason([]);
    setSelectedStyle({ label: "", value: "" });
    setStyleOption([]);
    setSelectedSection({ label: "", value: "" });
    setFromDate(null);
    setToDate(null);
    reset({ buyer: null, fromdate: null, todate: null });
    loadSection();
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  useEffect(() => {
    loadCompany();
    loadBuyerOptions();
    getYear();
    loadSection();
  }, []);

  const loadCompany = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyValue(res.data.res));
  };

  const loadSection = () => {
    return instance
      .post(
        `style_additional/get_additional_operation_by_user/${globalValue.userid}`
      )
      .then((res) => {
        var result = res.data.res;
        if (result) {
          result.unshift({ label: "Cutting and Finishing", value: "0" });
          setSelectedSection({
            label: result[0]?.label,
            value: result[0]?.value,
          });
          setSection(result);
          const today = new Date();
          const twoMonthsLater = new Date();
          twoMonthsLater.setMonth(today.getMonth() + 2);

          const formatDate = (date) => {
            return date.toISOString().split("T")[0]; // Format: YYYY-MM-DD
          };

          setFromDate(formatDate(today));
          setToDate(formatDate(twoMonthsLater));
          viewReport(
            "0",
            "0",
            "0",
            "0",
            result[0]?.value,
            formatDate(today),
            formatDate(twoMonthsLater),
            "0"
          );
        }
      });
  };

  const loadFloor = (companyid) => {
    setFloor(null);
    setSelecteFloor({ label: "", floor: "" });

    return instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyid)}`)
      .then((res) => setFloor(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/get_planned_season_by_buyer/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `Common/get_planned_style_by_season_and_buyer/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handelDateChange = (e) => {
    setFromDate(e.target.value);
  };

  const handelCloseDateChange = (e) => {
    setToDate(e.target.value);
  };

  // const { register, control, handleSubmit, errors, reset, getValues } = useForm(
  //     {
  //         mode: "onTouched",
  //     }
  // );

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  // const grouped = {};
  const [maxGrp, setMaxGrp] = useState(0);
  const [grouped, setGrouped] = useState({}); // this will be passed to the form

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState([]); // this will be passed to the form
  const [filteredData, setFilteredData] = useState([]);

  const viewReport = (
    company,
    buyer,
    season,
    style,
    section,
    fromdate,
    todate,
    floor
  ) => {
    if (fromdate && todate) {
      instance
        .post(
          `style_additional/get_plan_data_by_section_daily/${encodeURIComponent(
            company
          )}/${encodeURIComponent(buyer)}/${encodeURIComponent(season)}
  /${encodeURIComponent(style)}/${encodeURIComponent(
            section
          )}/${encodeURIComponent(fromdate)}/${encodeURIComponent(
            todate
          )}/${encodeURIComponent(floor)}`
        )

        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setShowForm(true);
            const groupedByStyle = result.reduce((acc, row) => {
              const key = `${row.buyer}|${row.season}|${row.style}|${row.lineName}`;
              if (!acc[key]) {
                acc[key] = {
                  buyer: row.buyer,
                  season: row.season,
                  style: row.style,
                  lineName: row.lineName,
                  OrderQty: row.OrderQty,
                  weeks: {}, // hold week-specific data here
                };
              }
              acc[key].weeks[row.weekNumber] = {
                // OrderQty: row.OrderQty,
                planQty: row.planQty,
                productionQty: row.productionQty,
                totalProduction: row.totalProduction,
              };
              return acc;
            }, {});

            const normalizedData = Object.values(groupedByStyle); // Final data for rendering
            setFormData(normalizedData);
            setFilteredData(normalizedData);

            // Also update grouped week-wise for headers
            const weekGroups = result.reduce((acc, row) => {
              if (!acc[row.weekNumber]) acc[row.weekNumber] = [];
              acc[row.weekNumber].push(row);
              return acc;
            }, {});

            setGrouped(weekGroups);

            const maxWeek = Math.max(...Object.keys(weekGroups).map(Number));
            setMaxGrp(maxWeek);
          } else {
            toast.error("No Data Found");
          }
        });
    }
  };

  const exportToExcel = () => {
    const table = document.getElementById("dataTable");

    table.querySelectorAll("input").forEach((input) => {
      input.parentElement.textContent = input.value;
    });

    const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office"
          xmlns:x="urn:schemas-microsoft-com:office:excel"
          xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="utf-8"></head>
      <body>${table.outerHTML}</body>
    </html>
  `;

    const blob = new Blob([html], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "DailyStyleVisualization.xls";
    a.click();
    URL.revokeObjectURL(url);
  };

  const headerSticky = (top, left, zIndex) => ({
    position: "sticky",
    top: top,
    left: left,
    background: "#e0f7fa",
    zIndex: zIndex,
    fontWeight: "bold",
    fontSize: "15px",
    textAlign: "center",
    verticalAlign: "middle",
  });

  const subHeaderSticky = (top) => ({
    position: "sticky",
    top: top,
    backgroundColor: "white",
    fontSize: "13px",
    fontWeight: "bolder",
    zIndex: 5,
    textAlign: "center",
  });

  const cellSticky = (left, zIndex) => ({
    position: "sticky",
    left: left,
    background: "#fff",
    zIndex: zIndex,
    textAlign: "center",
    color: "black",
    fontSize: "10PX",
    fontWeight: "bold",
  });

  const cellStickyGroup = (left, zIndex) => ({
    position: "sticky",
    left: left,
    background: "#fff",
    zIndex: zIndex,
    textAlign: "center",
    color: "black",
    fontSize: "10PX",
    fontWeight: "bold",
    verticalAlign: "middle",
  });

  const [filters, setFilters] = useState({
    buyer: "",
    season: "",
    style: "",
  });

  const handleFilterChange = (field, value) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [field]: value,
    }));

    const newFilteredData = formData.filter((item) => {
      const buyerMatch = item.buyer
        ?.toLowerCase()
        .includes(
          field === "buyer" ? value.toLowerCase() : filters.buyer.toLowerCase()
        );
      const seasonMatch = item.season
        ?.toLowerCase()
        .includes(
          field === "season"
            ? value.toLowerCase()
            : filters.season.toLowerCase()
        );
      const styleMatch = item.style
        ?.toLowerCase()
        .includes(
          field === "style" ? value.toLowerCase() : filters.style.toLowerCase()
        );

      return buyerMatch && seasonMatch && styleMatch;
    });

    setFilteredData(newFilteredData);
  };

  // let serialCounter = 1;
  // const groupedByBuyerSeason = filteredData.reduce((acc, item) => {
  //   if (!acc[item.buyer]) acc[item.buyer] = {};
  //   if (!acc[item.buyer][item.season]) acc[item.buyer][item.season] = [];
  //   acc[item.buyer][item.season].push(item);
  //   return acc;
  // }, {});

  let serialCounter = 1;

  const groupedByBuyerSeason = filteredData.reduce((acc, item) => {
    if (!acc[item.buyer]) acc[item.buyer] = {};
    if (!acc[item.buyer][item.season]) acc[item.buyer][item.season] = [];
    acc[item.buyer][item.season].push(item);
    return acc;
  }, {});

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={company ? company : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelecteCompany({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadFloor(val.label),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
                              )
                            }
                            value={{
                              label: selectedCompany.label,
                              value: selectedCompany.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Buyer :</label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={buyer ? buyer : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false),
                                handleChangeBuyer(val.value),
                                setSelectedSeason({ label: "", value: "" })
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

              <div className="col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={season ? season : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSeason({
                                  label: val.label,
                                  value: val.value,
                                }),
                                handleChangeSeason(val.value),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
                              )
                            }
                            value={{
                              label: selectedSeason.label,
                              value: selectedSeason.value,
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
                    <label className="col-md-4  control-label">Style :</label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={styleOption ? styleOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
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
                    <label className="col-md-4  control-label">Section :</label>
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
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={section ? section : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSection({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setFormData([]),
                                setFilteredData([]),
                                setShowForm(false)
                              )
                            }
                            value={{
                              label: selectedSection.label,
                              value: selectedSection.value,
                            }}
                            isDisabled={section.length == 1 ? true : false}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">From Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromdate"
                      id="fromdate"
                      value={fromdate}
                      onChange={handelDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right required">
                    <label className="control-label">To Date: </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="todate"
                      id="todate"
                      value={todate}
                      onChange={handelCloseDateChange}
                      ref={register}
                    />
                  </div>
                </div>
              </div>

              <div className="col-md-3">
                <div className="pull-left">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={() => {
                          viewReport(
                            selectedCompany.value ? selectedCompany.value : 0,
                            selectedBuyer.value ? selectedBuyer.value : 0,
                            selectedSeason.value ? selectedSeason.value : 0,
                            selectedStyle.value ? selectedStyle.value : 0,
                            selectedSection.value ? selectedSection.value : 0,
                            fromdate,
                            todate,
                            0
                          );
                        }}
                        className="btn btn-primary"
                        data-placement="top"
                        title="View"
                        data-toggle="collapse"
                        data-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        <i className="fa fa-search"></i>View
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
                        // type="reset"
                        onClick={exportToExcel}
                        className="btn btn-success"
                        data-toggle="tooltip"
                        data-placement="Excel"
                        title="Excel"
                      >
                        <i className="fa fa-file-excel-o"></i>Export to Excel
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showForm && (
          <Container
            fluid
            style={{
              padding: 0,
              height: "70vh",
              overflow: "auto",
              position: "relative",
            }}
          >
            <Table
              bordered
              className="text-center align-middle"
              style={{
                borderCollapse: "separate",
                borderSpacing: 0,
                tableLayout: "fixed",
                minWidth: "1800px",
              }}
              id="dataTable" // Assign an ID to the table for easy selection
            >
              <colgroup>
                <col style={{ width: 30 }} />
                <col style={{ width: 150 }} />
                <col style={{ width: 100 }} />
                <col style={{ width: 150 }} />
                <col style={{ width: 150 }} />
                {Object.keys(grouped)
                  .sort((a, b) => Number(a) - Number(b))
                  .map((week) => (
                    <React.Fragment key={`colgroup-${week}`}>
                      <col style={{ width: 50 }} /> {/* Plan Qty */}
                      <col style={{ width: 50 }} /> {/* Production */}
                      <col style={{ width: 60 }} /> {/* Total Production */}
                    </React.Fragment>
                  ))}
              </colgroup>

              <thead>
                <tr>
                  <th rowSpan={2} style={headerSticky(0, 0, 1001)}>
                    SL.
                  </th>

                  <th style={headerSticky(0, 30, 1001)}>Buyer</th>
                  <th style={headerSticky(0, 180, 1001)}>Season</th>
                  <th style={headerSticky(0, 280, 1001)}>Style</th>

                  <th rowSpan={2} style={headerSticky(0, 430, 1001)}>
                    Order Qty
                  </th>
                  <th rowSpan={2} style={headerSticky(0, 580, 1001)}>
                    Line
                  </th>

                  {Object.keys(grouped)
                    .sort((a, b) => Number(a) - Number(b))
                    .map((week) => {
                      const weekData = grouped[week]?.[0];
                      return (
                        <th
                          key={`grp-label-${week}`}
                          colSpan={3}
                          style={{
                            position: "sticky",
                            top: 0,
                            backgroundColor: "rgb(70 75 72)",
                            color: "white",
                            fontWeight: "bolder",
                            fontSize: "15px",
                            zIndex: 5,
                            textAlign: "center",
                            borderRight: "8px solid white",
                          }}
                        >
                          {weekData?.weekNumber || week}
                        </th>
                      );
                    })}
                </tr>

                <tr>
                  <th
                    style={{
                      ...headerSticky(45, 30, 1001),
                      padding: 0,
                      minWidth: "120px",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Filter Buyer"
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                        padding: "5px",
                      }}
                      onChange={(e) =>
                        handleFilterChange("buyer", e.target.value)
                      }
                    />
                  </th>

                  <th
                    style={{
                      ...headerSticky(45, 180, 1001),
                      padding: 0,
                      minWidth: "120px",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Filter Season"
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                        padding: "5px",
                      }}
                      onChange={(e) =>
                        handleFilterChange("season", e.target.value)
                      }
                    />
                  </th>

                  <th
                    style={{
                      ...headerSticky(45, 280, 1001),
                      padding: 0,
                      minWidth: "120px",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Filter Style"
                      style={{
                        width: "100%",
                        height: "100%",
                        border: "none",
                        padding: "5px",
                      }}
                      onChange={(e) =>
                        handleFilterChange("style", e.target.value)
                      }
                    />
                  </th>

                  {Object.keys(grouped)
                    .sort((a, b) => Number(a) - Number(b))
                    .map((week) => (
                      <React.Fragment key={`grp-header-${week}`}>
                        <th style={subHeaderSticky(45)}>Plan Qty</th>
                        <th style={subHeaderSticky(45)}>Prod.</th>
                        <th style={subHeaderSticky(45)}>Total Prod.</th>
                      </React.Fragment>
                    ))}
                </tr>
              </thead>

              <tbody>
                {(() => {
                  const grandTotals = {}; // week => {plan, prod, total}

                  return Object.entries(groupedByBuyerSeason)
                    .map(([buyer, seasons]) => {
                      const buyerTotals = {}; // week => {plan, prod, total}

                      const buyerRowCount = Object.values(seasons).reduce(
                        (sum, items) => sum + items.length,
                        0
                      );
                      let buyerRendered = false;

                      const buyerRows = Object.entries(seasons).map(
                        ([season, items]) => {
                          const groupedByStyle = items.reduce((acc, item) => {
                            if (!acc[item.style]) acc[item.style] = [];
                            acc[item.style].push(item);
                            return acc;
                          }, {});

                          const seasonRowCount = items.length;
                          let seasonRendered = false;

                          return Object.entries(groupedByStyle).map(
                            ([style, styleItems]) => {
                              const styleRowCount = styleItems.length;
                              let styleRendered = false;

                              return styleItems.map((item, index) => {
                                const currentSerial = serialCounter++;

                                return (
                                  <tr
                                    key={`${buyer}-${season}-${style}-${index}`}
                                  >
                                    <td style={cellSticky(0, 3)}>
                                      {currentSerial}
                                    </td>

                                    {!buyerRendered && (
                                      <td
                                        rowSpan={buyerRowCount}
                                        style={cellStickyGroup(30, 3)}
                                      >
                                        {buyer}
                                      </td>
                                    )}

                                    {!seasonRendered && (
                                      <td
                                        rowSpan={seasonRowCount}
                                        style={cellStickyGroup(180, 3)}
                                      >
                                        {season}
                                      </td>
                                    )}

                                    {!styleRendered && (
                                      <>
                                        <td
                                          rowSpan={styleRowCount}
                                          style={cellStickyGroup(280, 3)}
                                        >
                                          {style}
                                        </td>
                                        <td
                                          rowSpan={styleRowCount}
                                          style={cellStickyGroup(430, 3)}
                                        >
                                          {styleItems[0].OrderQty}
                                        </td>
                                      </>
                                    )}

                                    <td style={cellSticky(580, 3)}>
                                      {item.lineName}
                                    </td>

                                    {Object.keys(grouped)
                                      .sort((a, b) => Number(a) - Number(b))
                                      .map((week) => {
                                        const rowMatch =
                                          grouped[week]?.find(
                                            (d) =>
                                              d.buyer === item.buyer &&
                                              d.season === item.season &&
                                              d.style === item.style &&
                                              d.lineName === item.lineName
                                          ) || {};

                                        const plan = rowMatch.planQty || 0;
                                        const prod = 0;
                                        const total = 0;

                                        // accumulate buyer totals
                                        if (!buyerTotals[week])
                                          buyerTotals[week] = {
                                            plan: 0,
                                            prod: 0,
                                            total: 0,
                                          };
                                        buyerTotals[week].plan += plan;
                                        buyerTotals[week].prod += prod;
                                        buyerTotals[week].total += total;

                                        // accumulate grand totals
                                        if (!grandTotals[week])
                                          grandTotals[week] = {
                                            plan: 0,
                                            prod: 0,
                                            total: 0,
                                          };
                                        grandTotals[week].plan += plan;
                                        grandTotals[week].prod += prod;
                                        grandTotals[week].total += total;

                                        return (
                                          <React.Fragment
                                            key={`row-${buyer}-${season}-${style}-${week}`}
                                          >
                                            <td
                                              style={{
                                                backgroundColor: "#2e597d",
                                                color: "white",
                                                fontSize: "10px",
                                                fontWeight: "bold",
                                              }}
                                            >
                                              {plan}
                                            </td>
                                            <td
                                              style={{
                                                backgroundColor: "#fff2cc",
                                                borderRight: "1px solid white",
                                                fontSize: "10px",
                                                fontWeight: "bold",
                                              }}
                                            >
                                              {prod}
                                            </td>
                                            <td
                                              style={{
                                                backgroundColor:
                                                  "rgb(44 113 44)",
                                                color: "white",
                                                borderRight: "8px solid white",
                                                fontSize: "10px",
                                                fontWeight: "bold",
                                              }}
                                            >
                                              {total}
                                            </td>
                                          </React.Fragment>
                                        );
                                      })}

                                    {(() => {
                                      buyerRendered = true;
                                      seasonRendered = true;
                                      styleRendered = true;
                                    })()}
                                  </tr>
                                );
                              });
                            }
                          );
                        }
                      );

                      // buyer subtotal row
                      buyerRows.push(
                        <tr
                          key={`buyer-total-${buyer}`}
                          style={{
                            backgroundColor: "#BC5",
                            fontWeight: "bold",
                            color: "black",
                          }}
                        >
                          <td colSpan={6} style={{ textAlign: "right" }}>
                            Total for {buyer}
                          </td>
                          {Object.keys(grouped)
                            .sort((a, b) => Number(a) - Number(b))
                            .map((week) => {
                              const t = buyerTotals[week] || {
                                plan: 0,
                                prod: 0,
                                total: 0,
                              };
                              return (
                                <React.Fragment
                                  key={`buyer-total-${buyer}-${week}`}
                                >
                                  <td>{t.plan}</td>
                                  <td>{t.prod}</td>
                                  <td>{t.total}</td>
                                </React.Fragment>
                              );
                            })}
                        </tr>
                      );

                      return buyerRows;
                    })
                    .flat()
                    .concat(
                      // grand total row
                      <tr
                        key="grand-total"
                        style={{
                          backgroundColor: "#BC5",
                          fontWeight: "bold",
                          color: "black",
                        }}
                      >
                        <td colSpan={6} style={{ textAlign: "right" }}>
                          Grand Total
                        </td>
                        {Object.keys(grouped)
                          .sort((a, b) => Number(a) - Number(b))
                          .map((week) => {
                            const g = grandTotals[week] || {
                              plan: 0,
                              prod: 0,
                              total: 0,
                            };
                            return (
                              <React.Fragment key={`grand-total-${week}`}>
                                <td>{g.plan}</td>
                                <td>{g.prod}</td>
                                <td>{g.total}</td>
                              </React.Fragment>
                            );
                          })}
                      </tr>
                    );
                })()}
              </tbody>
            </Table>
          </Container>
        )}
      </div>
    </>
  );
}

export default DailyStyleVisualization;
