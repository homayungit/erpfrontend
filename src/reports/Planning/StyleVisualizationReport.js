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
//import DataVisualization from "./DataVisualization";
//import { Row, Col, Form } from 'react-bootstrap';
import { Table, Container } from "react-bootstrap";
//import "./Table.css";
//import * as XLSX from "xlsx"; // Import the xlsx library

function StyleVisualizationReport() {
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
          debugger;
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
      debugger;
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
            return date.toISOString().split("T")[0];
          };

          setFromDate(formatDate(today));
          setToDate(formatDate(twoMonthsLater));
          // viewReport(
          //   "0",
          //   "0",
          //   "0",
          //   "0",
          //   result[0]?.value,
          //   formatDate(today),
          //   formatDate(twoMonthsLater),
          //   "0"
          // );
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
    todate
  ) => {
    if (fromdate && todate) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Planning/StyleVisualization/StyleVisualization.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&CompanyId=" +
        company +
        "&BuyerId=" +
        buyer +
        "&SeasonId=" +
        season +
        "&StyleId=" +
        style +
        "&SectionId=" +
        section +
        "&Fromdate=" +
        fromdate +
        "&Todate=" +
        todate;
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Enter Required Fields !");
    }
  };

  const exportToExcel = () => {
    const table = document.getElementById("dataTable");
    table.querySelectorAll("input").forEach((input) => {
      input.parentElement.textContent = input.value;
    });
    const htmls = table.outerHTML;
    window.open("data:application/vnd.ms-excel," + encodeURIComponent(htmls));
  };

  //  const exportToExcel = () => {
  //     const worksheet = XLSX.utils.table_to_sheet(document.getElementById('dataTable')); // Get table by ID
  //     const workbook = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  //     // Trigger Excel download
  //     XLSX.writeFile(workbook, "Daily_Report.xlsx");
  //   };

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
                        className="btn btn-primary"
                        onClick={() => {
                          viewReport(
                            selectedCompany.value || 0,
                            selectedBuyer.value || 0,
                            selectedSeason.value || 0,
                            selectedStyle.value || 0,
                            selectedSection.value || 0,
                            fromdate || 0,
                            todate || 0
                          );
                        }}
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
                    <li className="list-inline-item"></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StyleVisualizationReport;
