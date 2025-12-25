import React, { useState, useEffect } from 'react'
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function WeeklyProjectionSummary() {

    const [year, setYear] = useState([]);
    const [month, setMonth] = useState([]);
    const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
    const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });

    var Year = "";
    var Month = "";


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
                    debugger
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
                    Month = element.label
                    setSelectedMonth({ value: element.value, label: element.label });
                }
            });

        });
    }

    const resetForm = (e) => {
        e.preventDefault();
        getYear();
    };

    useEffect(() => {
        getYear();
    }, []);

    const { control } = useForm(
        {
            mode: "onTouched",
        }
    );

    const viewReport = () => {
        debugger
        if (selectedYear.label && selectedMonth.label) {
            var Token = localStorage.getItem("token");
            var src = ReportBaseURL + "Production/WeeklyProjectionSummery/weeklyProjectionSummery.aspx?";
            debugger
            src = src + "tkcnfrce=" + Token + "&year=" + selectedYear.label + "&month=" + selectedMonth.label + "&IsApproved=" + 1;
            //Create a dynamic iframe here and append this to div tag
            var iframe =
                '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
                src +
                '" allowfullscreen></iframe>';
            window.open(src, "_blank");
            window.focus();
        }

        // if (selectedYear.label && selectedMonth.label) {
        //     var Token = localStorage.getItem("token");
        //     var src = ReportBaseURL + "Production/FactoryWiseProjectionSummary/FactoryWiseProjectionSummary.aspx?";
        //     debugger
        //     src = src + "tkcnfrce=" + Token + "&year=" + selectedYear.label + "&month=" + selectedMonth.label + "&IsApproved=" + 1;
        //     //Create a dynamic iframe here and append this to div tag
        //     var iframe =
        //         '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        //         src +
        //         '" allowfullscreen></iframe>';
        //     window.open(src, "_blank");
        //     window.focus();
        // }


        else {
            toast.error("Please Select All Required Fields..!!!");
        }

    };

    return (
        <>
            <ToastLoad />
            <div id="accordion">
                <div className="card">
                    <div className="card-body">
                        <div className="form-row">
                            <div className="col-md-2">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Year :</label>
                                        <div className="col-md-7 ">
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
                                                name="month"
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
                                <div className="pull-right">
                                    <ul className="list-inline m-0">
                                        <li className="list-inline-item">
                                            <button
                                                type="submit"
                                                onClick={viewReport}
                                                className="btn btn-primary"
                                                data-placement="top" title="View"
                                                data-toggle="collapse"
                                                data-target="#collapseOne"
                                                aria-expanded="true" aria-controls="collapseOne">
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

                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WeeklyProjectionSummary
