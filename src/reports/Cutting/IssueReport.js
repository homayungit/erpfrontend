import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function IssueReport() {
    const [fromdates, setFromDates] = useState(null);
    const [todates, setToDates] = useState(null);
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

    const [styleOption, setStyleOption] = useState(null);
    const [selectedStyle, setSelectedStyle] = useState({
        label: "",
        value: "",
    });

    const [season, setSeason] = useState(null);
    const [selectedSeason, setSelectedSeason] = useState({
        label: "",
        value: "",
    });

   // const [po, setPo] = useState(null);
    //const [selectedPo, setSelectedPo] = useState({ label: "", value: "" })
    const [floorItemOption, setFloorItemOption] = useState();
    const [selectedFloorId, setSelectedFloorId] = useState({
      label: "",
      value: "",
    });

    const [po, setPo] = useState(null);
    const [selectedPo, setSelectedPo] = useState({
      label: "",
      value: "",
    });

    const history = useHistory();
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
        backgroundColor: "white",
    };
    const { register, control } = useForm({
        mode: "onTouched",
    });

    useEffect(() => {
        loadBuyerOptions();
        loadFloorId();
        //loadPo(0);
    }, []);

    const loadBuyerOptions = () => {
        return instance
            .post("Common/GetDropDownBuyer")
            .then((res) => setBuyerOption(res.data.res));
    };

    const loadFloorId = () => {
        return instance
          .post("Common/get_floor_id")
          .then((res) => setFloorItemOption(res.data.res));
      };

    const handleChangeBuyer = (value) => {
        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeason(res.data.res));
    };


    const handleChangeSeason = (value) => {
        debugger
        var buyer = selectedBuyer.value;
        instance
            .post(`Common/get_cutting_style/${
                encodeURIComponent(buyer)}/${
                  encodeURIComponent(value)}`)
            .then((res) => setStyleOption(res.data.res));
    };

    // const loadPo = (po) => {
    //     //debugger
    //     return instance
    //       .post(`Common/get_lay_Previous_Cutting_Stock_Po/${po}`)
    //       .then((res) => {
    //         setPo(res.data.res);
    //       });
    //   };

    const handleChangeStyle = (value) => {
        debugger
        var buyer = selectedBuyer.value;
        var season = selectedSeason.value
        instance
            .post(`Common/get_cutting_po/${
                encodeURIComponent(buyer)}/${
                  encodeURIComponent(season)}/${
                    encodeURIComponent(value)}`)
            .then((res) => setPo(res.data.res));
    };

    const backToList = () => {
        history.goBack();
        resetForm();
    };

    const resetForm = (e) => {
        setSelectedBuyer({ value: "", label: "" });
        setSelectedSeason({ value: "", label: "" });
        setSelectedStyle({ value: "", label: "" });
        setSelectedPo({ value: "", label: "" });
        setSelectedFloorId({value: "", label: "" });
        setFromDates("");
        setToDates("");
        setPo(null);
        setSeason(null);
        setStyleOption(null);
    };

    const handleViews = () => {
        const fromdate = fromdates;
        const todate = todates;
        const buyerId = selectedBuyer.value;
        const seasonId = selectedSeason.value;
        const styleId = selectedStyle.value;
        const floorId=selectedFloorId.label;
        const po=selectedPo.label;

        debugger
        if (fromdate && todate) {
            var Token = localStorage.getItem("token");
            var src = ReportBaseURL + "Cutting/CuttingIssue/CuttingIssue.aspx?";
            src = src + "tkcnfrce=" + Token +
                "&fromdate=" + fromdate +
                "&todate=" + todate +
                "&buyerId=" + buyerId +
                "&seasonId=" + seasonId +
                "&styleId=" + styleId +
                "&floorId=" + floorId+
                "&po=" + po;

            var iframe =
                '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
                src +
                '" allowfullscreen></iframe>';
            window.open(src, "_blank");
            window.focus();
        } else {
            debugger;
            toast.error("Please Select All The Required Fields...!!!");
        }
    };

    return (
        <>
            <ToastLoad />
            <div className="card">
                <div>
                    <div
                        className="card-body"
                        style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
                    >
                        <div className="form-row pt-2">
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
                                                setFromDates(e.target.value);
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
                                                setToDates(e.target.value);
                                            }}
                                            ref={register}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                            <div className="row">
                            <div className="col-lg-4 text-right">
                                <label className="control-label">Floor:</label>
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
                                    options={floorItemOption}
                                    onChange={(e) => {
                                        onChange(e.label);
                                        // handleChangeBuyer(e.value);
                                    // getGridList(0, 0, 0, 0, e.value);
                                        // setSizeOption(null);

                                        setSelectedFloorId({
                                        label: e.label,
                                        value: e.value,
                                        });
                                        // setBuyerOption();
                                        // setSelectedBuyer({ label: "", value: "" });
                                        // setSeason([]);
                                        // setSelectedSeason({ label: "", value: "" });
                                        // setStyleOption([]);
                                        // setSelectedStyle({ label: "", value: "" });
                                    }}
                                    value={{
                                        value: selectedFloorId.value,
                                        label: selectedFloorId.label,
                                    }}
                                    />
                                )}
                                name="buyer"
                                control={control}
                                />
                            </div>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                                <div className="row">
                                    <div className="col-lg-4 text-right">
                                        <label className="control-label">Buyer:</label>
                                    </div>
                                    <div className="col-lg-7">
                                        <Controller
                                            render={({ onChange, value }) => (
                                                <Select
                                                    styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                    }}
                                                    options={buyerOption}
                                                    onChange={(e) => {
                                                        onChange(e.label);
                                                        setSelectedSeason({ value: "", label: "" });
                                                        handleChangeBuyer(e.value);

                                                        setSelectedBuyer({
                                                            label: e.label,
                                                            value: e.value,
                                                        });
                                                        setSelectedSeason({ value: "", label: "" });
                                                        setSelectedStyle({ value: "", label: "" });
                                                        setSelectedPo({ value: "", label: "" });
                                                    }}
                                                    value={{
                                                        value: selectedBuyer.value,
                                                        label: selectedBuyer.label,
                                                    }}
                                                />
                                            )}
                                            name="buyer"
                                            control={control}
                                        />
                                    </div>
                                </div>
                            </div>                    

                        </div>
                        <div className="form-row">

                        
                        <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label">
                                            Season :
                                        </label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="season"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        options={season}
                                                        onChange={(e) => {
                                                            onChange(e.label);
                                                            setSelectedSeason({
                                                                label: e.label,
                                                                value: e.value,
                                                            });
                                                            setSelectedStyle({ value: "", label: "" });
                                                            setSelectedPo({ value: "", label: "" });
                                                            handleChangeSeason(e.value);
                                                        }}
                                                        value={{
                                                            value: selectedSeason.value,
                                                            label: selectedSeason.label,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label">
                                            Style :
                                        </label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="style"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        options={styleOption}
                                                        onChange={(e) => {
                                                            onChange(e.label);
                                                            setSelectedStyle({
                                                                label: e.label,
                                                                value: e.value,
                                                            });
                                                            setSelectedPo({ value: "", label: "" });
                                                            handleChangeStyle(e.value);
                                                        }}
                                                        value={{
                                                            value: selectedStyle.value,
                                                            label: selectedStyle.label,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>


                           <div className="form-group col-md-3">
                            <div className="form-horizontal">
                            <div className="row form-group">
                                <label className="col-md-4  control-label">
                                Po :
                                </label>
                                <div className="col-md-7 ">
                                <Controller
                                    control={control}
                                    name="po"
                                    render={({ onChange, value, label, name, ref }) => (
                                    <Select
                                        options={po}
                                        onChange={(e) => {
                                        onChange(e.label);
                                        setSelectedPo({
                                            label: e.label,
                                            value: e.value,
                                        });
                                        }}
                                        value={{
                                        value: selectedPo.value,
                                        label: selectedPo.label,
                                        }}
                                    />
                                    )}
                                />
                                </div>
                            </div>
                            </div>
                        </div>

                            {/* <div className="form-group col-md-3">
                                <div className="row">
                                <div className="col-lg-4 text-right">
                                    <label className="control-label"> PO: </label>
                                </div>
                                <div className="col-lg-7">
                                    <Controller
                                    control={control}
                                    name="poNo"
                                    render={({ onChange, value, label, name, ref }) => (
                                        <Select
                                        classNamePrefix="select"
                                        cacheOptions
                                        defaultOptions
                                        styles={{
                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                        }}
                                        getOptionLabel={(e) => e.label}
                                        getOptionValue={(e) => e.value}
                                        options={po ? po : []}
                                        onChange={(val) =>
                                            onChange(
                                            (val.value, val.label),
                                            // loadPo(val.label),
                                            //loadColor(val.label),

                                            setSelectedPo({
                                                label: val.label,
                                                value: val.value,
                                            })
                                            )
                                        }
                                        onInputChange={(e, value) => {
                                            if (value !== "") {
                                            //debugger
                                            loadPo(e);
                                            }
                                        }}
                                        value={{
                                            label: selectedPo.label,
                                            value: selectedPo.value,
                                        }}
                                        />
                                    )}
                                    rules={{ required: "Please Select" }}
                                    />
                                </div>
                                </div>
                            </div> */}
                            <div className="form-group col-md-3">
                                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleViews()}
                                    >
                                        <i className="fa fa-search"> </i> View
                                    </button>
                                    <button className="btn btn-danger" onClick={resetForm}>
                                        <i className="fa fa-repeat"> </i> Reset
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default IssueReport;
