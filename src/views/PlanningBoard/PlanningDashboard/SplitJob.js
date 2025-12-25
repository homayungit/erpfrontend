import React, { useState, useEffect, useContext, useMemo } from "react";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ImageBaseURL from "src/axios/ImageUrl";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import { confirmAlert } from "react-confirm-alert";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import LoaderBar from "src/reusable/LoaderBar";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import TabPanel from "src/reusable/TabPanel";
import Chart from "react-google-charts";


function SplitJob({ data, callJobId, pocolumns, handleSelectChange, postAllDataPO }) {
    const { register, control, handleSubmit, errors, reset, getValues } = useForm(
        {
            mode: "onTouched",
        }
    );
    const inputStyle = {
        width: "100%",
        height: "37px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };


    const [learningCurve, setlearningCurve] = useState('');
    const [planQty, setPlanQty] = useState(0);
    const [cuttingQty, setCuttingQty] = useState(0);
    const [issueQty, setIssueQty] = useState(0);
    const [poListDataForSplit, setPoListDataForSplit] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const [jobDataForSplit, setJobDataForSplit] = useState([]);
    const [newPoList, setNewPoList] = useState([]);
    const [extractionPoList, setExtractionPoList] = useState([]);
    const [releasePoList, setReleasePoList] = useState([]);
    const [sizeListDataForSplit, setSizeListDataForSplit] = useState([]);
    const [jobNo, setjobNo] = useState("");
    const [jobTitle, setTitle] = useState("");
    const [smv, setSMV] = useState(0);
    const [pph, setPPH] = useState('');
    const [workingHour, setWorkingHour] = useState(0);
    const [dayBalanceData, setDayBalanceData] = useState(0);

    const [quantity, setQuantity] = useState('');
    const [quantityAddPo, setQuantityAddPo] = useState('');
    const [yearValue, setYearValue] = useState('');
    const [selectedYear, setSelecteYear] = useState({
        label: "",
        value: "",
    });
    const [capTypeGroup, setCapTypeGroup] = useState("");
    const [styleOption, setStyleOption] = useState([]);
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
    const [season, setSeason] = useState('');
    const [selectedSeason, setSelectedSeason] = useState({
        label: "",
        value: "",
    });
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [poOption, setpoOption] = useState('');
    const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
    const [selectedOperation, setSelectedOperation] = useState({
        label: "",
        value: "",
    });
    const [operationValue, setOperationValue] = useState('');
    const [colorOption, setColorOption] = useState('');
    const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
    const [mcNo, setMcNo] = useState(0);
    const [selectedlearningCurve, setSelectelearningCurve] = useState({
        label: "",
        value: "",
    });
    const [manPower, setManPower] = useState(48);
    const [percent, setPercent] = useState(0);
    const [prepercent, setPrePercent] = useState(0);
    const [effeciency, setEffeciency] = useState(75);
    const [masterId, setMasterId] = useState('');
    const [pcddate, setPcddate] = useState('');
    const [producationEndDate, setProducationEndDate] = useState('');
    const [workhr, setWorkhr] = useState(10);
    const [poMasterValue, setPoMasterValue] = useState('');

    useEffect(() => {
        PomasterById();
    }, []);

    const PomasterById = () => {
        handleCloseModal(false);
        setJobDataForSplit([]);
        instance
            .post(
                `Planning_unit/get_job_color_details_by_job_id/${encodeURIComponent(
                    callJobId
                )}`
            )
            .then((res) => {
                var result = res.data.res;
                // console.log(JSON.parse(result));
                setJobDataForSplit(JSON.parse(res.data.res));
                setShowModal(true);
            });

        poDetails("jd.PONo");
    };

    const poDetails = async (param) => {
        try {
            setPoListDataForSplit([]);
            const response = await instance.post(
                `Planning_unit/get_job_by_id_order_by/${encodeURIComponent(callJobId)}/${encodeURIComponent(param)}`
            );
            const result = JSON.parse(response.data.res);
            setPoMasterValue(result[0]);
            let plan = 0;
            let stock = 0;
            let issue = 0;
            result.forEach((dt) => {
                plan += dt.planned;
                stock += dt.StockQty;
                issue += dt.IssueQty;
            });

            setPoListDataForSplit(result);
            setPlanQty(plan);
            setCuttingQty(stock);
            setIssueQty(issue);


            setTimeout(() => {
                const firstResult = result[0];
                setWorkingHour(firstResult.workinghour);
                setCapTypeGroup(firstResult.capTypeGroup);
                setMasterId(firstResult.jobId);
                setjobNo(firstResult.jobtitle + firstResult.newtitleNo);
                setTitle(firstResult.jobtitle);
                setSMV(firstResult.SMV);
                setPercent(firstResult.AddQtyPctg);
                setPrePercent(firstResult.AddQtyPctg);
                setQuantity(firstResult.JobQty);
                setQuantityAddPo(firstResult.JobQty);
                setPPH(firstResult.PPH);
                setMcNo(firstResult.NoOfMachine);
                setPcddate(firstResult.pcddate);
                setProducationEndDate(firstResult.shipdate);
                setSelectelearningCurve({
                    label: firstResult.learningCurve || 0,
                    value: firstResult.learningCurveId || 0,
                });
                setSelecteYear({
                    label: firstResult.Year || 0,
                    value: firstResult.Year || 0,
                });
                setSelectedBuyer({ label: firstResult.buyer, value: firstResult.BuyerId });
                setSelectedSeason({ label: firstResult.season, value: firstResult.SeasonId });
                setSelectedStyle({
                    label: firstResult.style || "",
                    value: firstResult.StyleId || 0,
                });
                setSelectedOperation({ label: firstResult.Operation, value: firstResult.OperationId });
                setSelectedColor({ label: firstResult.jobColor, value: firstResult.jobColor });

                loadLearningCurve();
            }, 250);



        } catch (error) {
            console.error(error);
        }
    };



    const loadLearningCurve = () => {
        return instance.post("Common/get_learning_curve").then((res) => {
            setlearningCurve(res.data.res);
        });
    };

    const handleCloseModal = (value) => {
        if (value === true) {
            setShowModal(false);
        }

        setJobDataForSplit([]);
        setPoListDataForSplit([]);
        setjobNo("");
        setSMV(0);
        setPPH(0);
        setQuantity(0);
        setYearValue('');
        setSelecteYear({ label: "", value: "" });
        setStyleOption('');
        setSelectedStyle({ label: "", value: "" });
        setSeason('');
        setSelectedSeason({ label: "", value: "" });
        setSelectedBuyer({ label: "", value: "" });
        setpoOption('');
        setSelectedPo({ label: "", value: "" });
        setOperationValue('');
        setColorOption('');
        setSelectedColor({ label: "", value: "" });
        setMcNo(0);
        setlearningCurve('');
        setSelectelearningCurve({ label: "", value: "" });
        setManPower(48);
        setPercent(0);
        setEffeciency(75);
        setMasterId(0);
        setPcddate('');
        //  setSelectedPOList({ label: "", value: "" });
    };


    const calculatePPH = (man, eff) => {
        var result = Math.ceil(
            (parseInt(man) * (parseInt(eff) / 100) * 60) / parseInt(smv)
        );
        setPPH(result);
    };


    return (
        <>
            <Grid container spacing={1}>
                <Grid item xs={12}>
                    <div className="card">
                        <div>
                            <div
                                className="card-body"
                                style={{
                                    backgroundColor: "#b6e2b6",
                                    paddingTop: "5px",
                                }}
                            >
                                <div
                                    className="form-row"
                                    style={{
                                        backgroundColor: "#a9a89d",
                                        paddingTop: "10px",
                                        paddingBottom: "0px",
                                    }}
                                >
                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    Job No:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        readOnly
                                                        type="text"
                                                        style={inputStyle}
                                                        name="jobNo"
                                                        value={(poMasterValue.jobtitle + poMasterValue.newtitleNo) == undefined ?
                                                            "" : (poMasterValue.jobtitle + poMasterValue.newtitleNo)}

                                                        ref={register({ required: true })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    SMV:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        readOnly
                                                        type="text"
                                                        style={inputStyle}
                                                        name="smv"
                                                        min="0"
                                                        step="0.01"
                                                        value={poMasterValue.SMV == undefined ? 0 : poMasterValue.SMV}
                                                        ref={register({ required: true })}

                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    PPH:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        readOnly
                                                        type="number"
                                                        style={inputStyle}
                                                        ref={register({ required: true })}
                                                        name="pph"
                                                        value={pph ? pph : poMasterValue.PPH}

                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    Total Qty:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        readOnly
                                                        type="text"
                                                        style={inputStyle}
                                                        name="quantity"
                                                        value={poMasterValue.JobQty == undefined ? 0 : poMasterValue.JobQty}
                                                        ref={register({ required: true })}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-row  pt-2">
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-4 text-right">
                                                <label className="control-label required">
                                                    Buyer:
                                                </label>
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

                                                            value={{
                                                                value: poMasterValue.BuyerId,
                                                                label: poMasterValue.buyer,
                                                            }}
                                                            isDisabled
                                                        />
                                                    )}
                                                    name="buyer"
                                                    control={control}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4  control-label required">
                                                    Season :
                                                </label>
                                                <div className="col-md-7 ">
                                                    <Controller
                                                        control={control}
                                                        name="season"
                                                        render={() => (
                                                            <Select
                                                                value={{
                                                                    label: poMasterValue.season,
                                                                    value: poMasterValue.SeasonId,
                                                                }}
                                                                isDisabled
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
                                                    Cap Type Group :
                                                </label>
                                                <div className="col-md-7 ">
                                                    <input
                                                        style={inputStyle}
                                                        id="percent"
                                                        name="percent"
                                                        value={poMasterValue.capTypeGroup}
                                                        ref={register({ required: true })}
                                                        readOnly
                                                    // onChange={parcentCalculate
                                                    // }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-4 text-right">
                                                <label className="control-label required">
                                                    Style:
                                                </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <Controller
                                                    control={control}
                                                    name="styleId"
                                                    render={() => (
                                                        <Select
                                                            styles={{
                                                                menu: (provided) => ({
                                                                    ...provided,
                                                                    zIndex: 9999,
                                                                }),
                                                            }}
                                                            value={{
                                                                label: poMasterValue.StyleId,
                                                                value: poMasterValue.style,
                                                            }}
                                                            isDisabled
                                                        />
                                                    )}
                                                    rules={{ required: "Please Select" }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-4 text-right">
                                                <label className="control-label required">
                                                    Operation:
                                                </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <Controller
                                                    control={control}
                                                    name="itemId"
                                                    render={() => (
                                                        <Select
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

                                                            value={{
                                                                label: poMasterValue.Operation,
                                                                value: poMasterValue.OperationId,
                                                            }}
                                                            isDisabled
                                                        />
                                                    )}
                                                    rules={{ required: "Please Select" }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-4 text-right">
                                                <label className="control-label">
                                                    Color:
                                                </label>
                                            </div>
                                            <div className="col-lg-7">
                                                <Controller
                                                    control={control}
                                                    name="PO"
                                                    render={() => (
                                                        <Select
                                                            styles={{
                                                                menu: (provided) => ({
                                                                    ...provided,
                                                                    zIndex: 9999,
                                                                }),
                                                            }}

                                                            value={{
                                                                label: poMasterValue.jobColor,
                                                                value: poMasterValue.jobColor,
                                                            }}
                                                            isDisabled
                                                        />
                                                    )}
                                                    rules={{ required: "Please Select" }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    No Of M/C:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        type="number"
                                                        style={inputStyle}
                                                        name="mcNo"
                                                        min="0"
                                                        step="0.01"
                                                        value={poMasterValue.NoOfMachine}
                                                        ref={register({ required: true })}
                                                        onChange={(e) => {
                                                            setMcNo(e.target.value);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="row">
                                            <div className="col-lg-4 text-right">
                                                <label className="control-label required">
                                                    Learning Curve:
                                                </label>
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
                                                            options={learningCurve}
                                                            onChange={(e) => {
                                                                onChange(e.label);
                                                                setSelectelearningCurve({
                                                                    label: e.label,
                                                                    value: e.value,
                                                                });
                                                            }}
                                                            value={{
                                                                value: poMasterValue.learningCurveId,
                                                                label: poMasterValue.learningCurve,
                                                            }}
                                                        // isDisabled
                                                        />
                                                    )}
                                                    name="learningCurve"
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
                                                <label className="col-md-4 control-label required">
                                                    MP:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        type="text"
                                                        style={inputStyle}
                                                        name="manPower"
                                                        min="0"
                                                        step="0.01"
                                                        value={manPower}
                                                        ref={register({ required: true })}
                                                        onChange={(e) => {
                                                            setManPower(e.target.value);
                                                            calculatePPH(
                                                                e.target.value,
                                                                effeciency
                                                            );
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    Extra %:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        readOnly={data.length == 0 ? false : true}
                                                        type="number"
                                                        style={inputStyle}
                                                        id="percent"
                                                        name="percent"
                                                        min="0"
                                                        max="100"
                                                        step="0.01"
                                                        value={percent ? percent : poMasterValue.AddQtyPctg}
                                                        ref={register({ required: true })}
                                                        onChange={(e) =>
                                                            setPercent(e.target.value)
                                                        }

                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    Effeciency %:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        type="text"
                                                        style={inputStyle}
                                                        name="effeciency"
                                                        min="0"
                                                        step="0.01"
                                                        value={effeciency}
                                                        ref={register({ required: true })}
                                                        onChange={(e) => {
                                                            setEffeciency(e.target.value);
                                                            calculatePPH(manPower, e.target.value);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-group col-md-3">
                                        <div className="form-horizontal">
                                            <div className="row form-group">
                                                <label className="col-md-4 control-label required">
                                                    Work.Hr:
                                                </label>
                                                <div className="col-md-7">
                                                    <input
                                                        // readOnly
                                                        type="number"
                                                        style={inputStyle}
                                                        name="workhr"
                                                        min="0"
                                                        step="0.01"
                                                        value={workhr}
                                                        ref={register({ required: true })}
                                                        onChange={(e) => {
                                                            setWorkhr(e.target.value);
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex col-md-12">
                        <div className="col-md-3">
                            <Button
                                variant="success"
                                onClick={() => poDetails("jd.PONo")}
                            >
                                PO
                            </Button>
                            <Button
                                variant="warning"
                                onClick={() => poDetails("jd.Color")}
                            >
                                Color
                            </Button>
                            <Button
                                variant="danger"
                                onClick={() => poDetails("jd.SizeName")}
                            >
                                Size
                            </Button>
                        </div>
                        <div className="d-flex justify-content-center align-items-center col-md-3 bg-success">
                            <span className="m-2 font-weight-bold text-white ">
                                Planned Qty: {planQty ? planQty : 0}
                            </span>

                            <span className="m-2 font-weight-bold text-white ">
                                {" "}
                                Stock Qty: {cuttingQty ? cuttingQty : 0}
                            </span>

                            <span className="m-2 font-weight-bold text-white ">
                                {" "}
                                Issue Qty: {issueQty ? issueQty : 0}
                            </span>
                        </div>
                    </div>
                </Grid>
            </Grid>
            <Grid container spacing={1}>
                <Grid item xs={12}>
                    <MaterialTable
                        title="Po List"
                        onSelectionChange={handleSelectChange}
                        columns={pocolumns}
                        data={poListDataForSplit}
                        icons={tableIcons}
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
                            exportButton: true,
                            exportAllData: true,
                            selection: true,
                            showTitle: false,
                            toolbar: true,
                            search: true,
                            paging: false,

                            headerStyle: {
                                position: "static",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                color: "#fff",

                                height: 10,
                                width: 10,
                                fontSize: "12px",
                                overflow: "hidden",
                                textAlign: "center",
                            },
                            cellStyle: {
                                backgroundColor: "#05AABE",
                                color: "#fff",
                                height: "15px",
                                padding: "1px",
                                textAlign: "center",
                            },
                            rowStyle: {
                                fontSize: "13px",
                                border: "none",
                                height: "10px",
                                padding: "1px",
                            },
                            width: "600px",
                            maxBodyHeight: "300px",
                            overflowY: "inherit",
                            overflowX: "inherit",
                            actionsColumnIndex: -1,
                            addRowPosition: "first",
                        }}
                    />
                </Grid>
            </Grid>

            <Button variant="primary" onClick={postAllDataPO}>
                Split Job
            </Button>
        </>
    );

}
export default SplitJob;