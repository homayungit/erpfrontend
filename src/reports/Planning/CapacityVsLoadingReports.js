import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function CapacityVsLoadingReports() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [year, setYear] = useState([]);
  const [month, setMonth] = useState([]);
  const [week, setWeek] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

  const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
  const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
  const [buyer, setBuyer] = useState([]);

  const [brandOption, setBrandOption] = useState();
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  useEffect(() => {
    getYear();
    loadBuyerOptions();
  }, []);




  const loadBuyerOptions = () => {
    instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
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

      // data.forEach((element) => {
      //   if (element.label === date.split(" ")[2]) {
      //     debugger;
      //     handlemonth(element.label);
      //     setSelectedYear({ value: element.value, label: element.label });
      //   }
      // });
    });
  };

  




  const resetForm = (e) => {
    e.preventDefault();
    getYear();
    setSelectedBuyer({ label: "All", value: 0 });
    setSelectedBrand({ label: "All", value: 0 });
    setSelectedWeek({ label: "", value: "" });
    setSelectedSeason({ label: "All", value: 0 });
  };

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };


  // const handleChangeBuyer = (value) => {
  //     debugger
  //     var buyer = value;
  //     instance
  //         .post(`Common/buyerwiseseason/${buyer}`)
  //         .then((res) => {
  //             var data = res.data.res;
  //             data.unshift({ value: 0, label: " All " });
  //             setSeason(res.data.res)
  //             setSelectedSeason({ label: "All", value: 0 });
  //         });
  // };
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const viewReport = () => {
    debugger;
    if (selectedYear.label/* && selectedMonth.label && selectedWeek.value*/) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Planning/CapacityVsLoadingReports/CapacityVsLoadingReports.aspx?";
      debugger;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&year=" +
        selectedYear.label +
        /*"&month=" +
        selectedMonth.label +*/
        "&buyerId=" +
        selectedBuyer.value +
        /*"&brandId=" +
        selectedBrand.value +
        "&week=" +
        selectedWeek.value +
        "&season=" +
        selectedSeason.value +*/
        "&IsApproved=" +
        1;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />
      <div id="accordion">
        <div className="card">
          <div className="card-body">
            <div className="form-row">
              <div className="col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Year :
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="year"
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
                            options={year ? year : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedYear(
                                  {
                                    label: val.label,
                                    value: val.value,
                                  },
                              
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
              <div className="col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Buyer :
                    </label>
                    <div className="col-md-8 ">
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
                            options={buyerOption}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedBuyer({
                                  label: val.label,
                                  value: val.value,
                                }),

                                // setSelectedBrand({ label: "", value: "" }),
                                //setBrandOption([]),
                                // setSelectedSeason({ label: "", value: "" }),
                                //setSeason([]),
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

              
              <div className="col-md-12">
                <div className="pull-right">
                  <ul className="list-inline m-0">
                    <li className="list-inline-item">
                      <button
                        type="submit"
                        onClick={viewReport}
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
                        // type="reset"
                        // className="btn btn-danger"
                        // onClick={resetForm}
                        // data-toggle="tooltip"
                        // data-placement="Reset"
                        // title="Reset"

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

export default CapacityVsLoadingReports;
