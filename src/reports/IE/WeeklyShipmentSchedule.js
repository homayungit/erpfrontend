import React, { useState, useEffect, useContext } from 'react'
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function PaperlayoutReport() {
    const globalValue = useContext(GlobalValue);
    const history = useHistory();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [buyerOption, setBuyerOption] = useState();
    const [isShow, setIsShow] = useState(false);

    const [year, setYear] = useState([]);
    const [month, setMonth] = useState([]);
    const [week, setWeek] = useState([]);
    const [selectedWeek, setSelectedWeek] = useState({ value: "", label: "" });

    const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
    const [selectedMonth, setSelectedMonth] = useState({ value: "", label: "" });
    const [buyer, setBuyer] = useState([]);
    const [season, setSeason] = useState(null);
    const [selectedSeason, setSelectedSeason] = useState({ label: "", value: "" });
    var Year = "";
    var Month = "";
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
                    if (Year && Month) {
                        instance
                            .post(`Common/getWeek/${
                                encodeURIComponent(Year)}/${
                                  encodeURIComponent(Month)}`)
                            .then((res) => setWeek(res.data.res));
                    }
                }
            });

        });
    }

    const handleWeek = (month) => {
        if (selectedYear.label && selectedMonth.label) {
            debugger
            instance
                .post(`Common/getWeek/${
                    encodeURIComponent(selectedYear.label)}/${
                      encodeURIComponent(month.label)}`)
                .then((res) => setWeek(res.data.res));
        }
    };


    const resetForm = (e) => {
        e.preventDefault();
        getYear();
        setSelectedBuyer({ label: "", value: "" });
        setSelectedWeek({ label: "", value: "" });
        setSelectedSeason({ label: "", value: "" });

    };


    const inputStyle2 = {
        width: "50%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
    };

    useEffect(() => {
        loadBuyerOptions();
        getYear();
    }, []);

    const handleChangeBuyer = (value) => {

        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeason(res.data.res));
    };
    const { register, control, handleSubmit, errors, reset, getValues } = useForm(
        {
            mode: "onTouched",
        }
    );






    const viewReport = () => {
        debugger
        if (selectedYear.label && selectedMonth.label && selectedBuyer.value && selectedBuyer.value && selectedWeek.value && selectedSeason.value) {
            var Token = localStorage.getItem("token");
            var src = ReportBaseURL + "IE/WeeklyShipmentSchedule/WeeklyShipmentSchedule.aspx?";
            debugger
            src = src + "tkcnfrce=" + Token + "&year=" + selectedYear.label + "&month=" + selectedMonth.label + "&buyerId=" + selectedBuyer.value + "&week=" + selectedWeek.value + "&season=" + selectedSeason.value + "&IsApproved=" + 1;
            //Create a dynamic iframe here and append this to div tag
            var iframe =
                '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
                src +
                '" allowfullscreen></iframe>';
            window.open(src, "_blank");
            window.focus();
        }
        else {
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
                                                                    setSelectedMonth([]),
                                                                    setSelectedWeek([]),
                                                                    setSelectedBuyer([]),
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
                                                                setSelectedWeek([]),
                                                                handleWeek(val),
                                                                (val.value, val.label),
                                                                setSelectedMonth(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    },
                                                                    setSelectedBuyer([]),
                                                                    setSelectedSeason({ label: "", value: "" }),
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

                            <div className="col-md-2">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-5 control-label required">Week :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="week"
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
                                                        options={week ? week : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setSelectedWeek(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    },
                                                                ),
                                                                setSelectedSeason({ label: "", value: "" }),
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedWeek.label,
                                                            value: selectedWeek.value,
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
                                        <label className="col-md-4  control-label required">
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
                                                                ),

                                                                handleChangeBuyer(val.value),
                                                                setSelectedSeason({ label: "", value: "" }),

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
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label required">Season:</label>
                                    </div>
                                    <div className="col-lg-8    ">
                                        <Controller
                                            render={({ onChange, value }) => (
                                                <Select
                                                    options={season}
                                                    onChange={(e) => {
                                                        onChange(e.label);

                                                        setSelectedSeason({
                                                            label: e.label,
                                                            value: e.value,
                                                        });
                                                    }}
                                                    value={{
                                                        //how to access label here?
                                                        value: selectedSeason.value,
                                                        label: selectedSeason.label,
                                                    }}
                                                // defaultValue={{
                                                //     //how to access label here?
                                                //     value: selectedSeason.value,
                                                //     label: selectedSeason.label,
                                                // }}
                                                />
                                            )}
                                            name="season"
                                            control={control}
                                        />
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
                                                data-placement="top" title="View"
                                                data-toggle="collapse"
                                                data-target="#collapseOne"
                                                aria-expanded="true" aria-controls="collapseOne">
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
    )
}

export default PaperlayoutReport
