import React, { useState, useEffect, useContext, useRef } from "react";
import ToastLoad from "src/reusable/ToastLoad";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import jwt_decode from "jwt-decode";
import $ from "jquery";
 import { DownloadTableExcel } from "react-export-table-to-excel";
require("../LineCalculation/linecalculation.css");

function ProdLineCalculation() {
  const [data, setData] = useState({
    productionStartDate: "",
    productionEndDate: "",
    totalQty: null,
    manpower: null,
    smv: null,
    efficiency: null,
    workingHour: null,
  });
  const tableRef = useRef(null);
  // const [data, setData] = useState({
  //   productionStartDate: "2023-05-06",
  //   productionEndDate: "2023-06-26",
  //   totalQty: 50000,
  //   manpower: 50,
  //   smv: 70,
  //   efficiency: 60,
  //   workingHour: 10,
  // });
  const [learningCurve, setlearningCurve] = useState(null);
  const [selectedlearningCurve, setSelectelearningCurve] = useState({
    label: "",
    value: "",
  });

  // const [selectedlearningCurve, setSelectelearningCurve] = useState({
  //   label: "L.Curve-02 - New Style",
  //   value: 2,
  // });

  const [lineNo, setLineNo] = useState(null);
  const [lineNoLastindex, setLineNoLastindex] = useState(null);

  const [selectedLineNo, setSelectedLineNo] = useState({
    label: "",
    value: "",
  });
  const [mainData, setMainData] = useState(null);
  const [extraData, setExtraData] = useState(null);
  const [extraLineShow, setExtraLineShow] = useState(true);
  const [loopCounter, setLoopCounter] = useState();

  const [show, setShow] = useState(false); 
  const [showProcess, setShowProcess] = useState(false); 

  const [needLine, setNeedLine] = useState();
  const [perLineQuantity, setPerLineQuantity] = useState(0);
  const [pph, setPph] = useState();

  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;

  const backToList = () => {
    history.goBack();
    reset();
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const onInputChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  //calculatePPH();


  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const resetForm = (e) => {
    setSelectelearningCurve({ label: "", value: "" });
    setData({
      productionStartDate: "",
      productionEndDate: "",
      totalQty: "",
      manpower: "",
      smv: null,
      efficiency: null,
      workingHour: null,
    });
    $("#totalQty").val("");
    $("#manpower").val("");
    $("#smv").val(""); // data.productionEndDate("");
    $("#efficiency").val("");
    $("#workingHour").val("");
    $("#pph").val("");
    $("#perlineqty").val("");
    $("#needline").val("");
    setMainData(null);
    setExtraData(null);
    setExtraLineShow(true);
    setLoopCounter(null);

    // data.productionStartDate("");
    // data.totalQty(null);
    // data.manpower(null);
    // data.smv(null);
    // data.efficiency(null);
    // data.workingHour(null);

    setShow(false);
  };
  useEffect(() => {
    // const reloadCount = localStorage.getItem("ProdLineCalculation");
    // if (reloadCount < 1) {
    //   localStorage.setItem("ProdLineCalculation", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("ProdLineCalculation");
    // }
    loadLearningCurve();
    setShow(false);
  }, []);

  const loadLearningCurve = () => {
    return instance.post("Common/get_learning_curve").then((res) => {
      setlearningCurve(res.data.res);
    });
  };

  const handleProcess=()=>{
    lineNo.forEach((element,Idx) => {
      instance
    .post(
      `ProductionPlanning/GetEndDate/${
        encodeURIComponent(element.startDate)}/${
          encodeURIComponent(element.Duration)}`
    )
    .then((res) => {
      res= res.data.res;
      element.EndDate=  res;
      setLineNo((data) => [...lineNo]);
      setShowProcess(true);
    })
    });
  }
  // const endDatecalculation =  async(startDate,Duration) => {
  //   var res;
  //   await instance
  //   .post(
  //     `ProductionPlanning/GetEndDate/${startDate}/${Duration}`
  //   )
  //   .then((res) => {
  //     res= res.data.res;
           

  //   })
  //   return  res;
  // };
  
  
  const CalculationLineNo = () => {
    var masterData = {};
    masterData.id = parseInt(selectedlearningCurve.value);
    masterData.startdate = data.productionStartDate;
    masterData.enddate = data.productionEndDate;
    masterData.totalqty = parseFloat(data.totalQty);
    masterData.manpower = parseFloat(data.manpower);
    masterData.smv = parseFloat(data.smv);
    masterData.efficiency = parseFloat(data.efficiency);
    masterData.workinghour = parseFloat(data.workingHour);
    // masterData.id = parseInt(1);

    // masterData.startdate = "2022-07-03";
    // masterData.enddate = "2022-07-04";
    // masterData.totalqty = parseFloat(1620);
    // masterData.manpower = parseFloat(45);
    // masterData.smv = parseFloat(60);
    // masterData.efficiency = parseFloat(60);
    // masterData.workinghour = parseFloat(10);
    const master = { ...masterData, ...globalValue };

    if (
      !parseFloat(selectedlearningCurve.value) ||
      !data.productionStartDate ||
      !data.productionEndDate ||
      !parseFloat(data.totalQty) ||
      !parseFloat(data.manpower) ||
      !parseFloat(data.smv) ||
      !parseFloat(data.efficiency) ||
      !parseFloat(data.workingHour)
    ) {
      toast.error(`Please Enter Required Fields`);
    } else {
      instance
        .post("ProductionPlanning/PlanLineCalculation", JSON.stringify(master))
        .then((response) => {
          var result = JSON.parse(response.data.res);
          if (result) {
            setShowProcess(false);
            setMainData(result[0].maindata);
            setExtraData(result[0].extradata);
            var resl = result[0].resp.split("-");
            setPph(resl[2]);
            setNeedLine(resl[0]);
            setPerLineQuantity(resl[1]);
            var firstval =
              parseInt(resl[0]) === 1
                ? 1
                : parseInt(resl[0]) - parseInt(resl[3]);
            var array = [];
            var lineArray = [];

            for (let index = 0; index < firstval; index++) {
              array.push(index + 1);
              lineArray.push({
                value: index + 1,
                startDate: result[0].maindata[0].Date,
                Duration: result[0].maindata.length,
                Status: 0,
                EndDate: result[0].maindata[result[0].maindata.length - 1].Date,
                PrevDuration: result[0].maindata.length,
              });
            }
            setLoopCounter(array);
            console.log(array, "ARRAY");
            var showhide = resl[3] == "0" ? true : false;
            if (resl[3] == "1") {
              lineArray.push({
                value: lineArray.length + 1,
                startDate: result[0].maindata[0].Date,
                Duration: result[0].extradata.length,
                Status: 1,
                EndDate:
                  result[0].extradata[result[0].extradata.length - 1].Date,
                PrevDuration: result[0].extradata.length,
              });
            }
            console.log(lineArray);
            setLineNo(lineArray);
            var a=lineArray;
            setLineNoLastindex(result[0].extradata);
            setExtraLineShow(showhide);
            setShow(true);
          } else {
            toast.error("No Data Found !!!");
          }
        })
        .catch((error) => console.log(error));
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
            <div className="row">
              <div className="form-row col-md-6">
                <div className="form-row col-md-12 pt-3 bg-info">
                  <div className="form-group col-md-12">
                    <div className="row">
                      <div className="col-lg-3 text-right">
                        <label className="control-label required">
                          Learning Curve:
                        </label>
                      </div>
                      <div className="col-lg-6">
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
                                value: selectedlearningCurve.value,
                                label: selectedlearningCurve.label,
                              }}
                            />
                          )}
                          name="learningCurve"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row col-md-12 pt-4">
                  <div className="form-group col-md-6">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Production Start Date:
                        </label>
                      </div>
                      <div className="col-lg-6">
                        <input
                          type="date"
                          style={inputStyle}
                          name="productionStartDate"
                          id="productionStartDate"
                          value={data?.productionStartDate}
                          onChange={(e) => {
                            onInputChange(e);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-6">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Production End Date:
                        </label>
                      </div>
                      <div className="col-lg-6">
                        <input
                          type="date"
                          style={inputStyle}
                          name="productionEndDate"
                          id="productionEndDate"
                          value={data?.productionEndDate}
                          onChange={(e) => {
                            onInputChange(e);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row col-md-12">
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Total Qty:
                        </label>
                        <div className="col-md-6">
                          <input
                            type="number"
                            style={inputStyle}
                            name="totalQty"
                            id="totalQty"
                            min="0"
                            step="1"
                            defaultValue={data?.totalQty}
                            onChange={(e) => {
                              onInputChange(e);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Manpower:
                        </label>
                        <div className="col-md-6">
                          <input
                            type="number"
                            style={inputStyle}
                            name="manpower"
                            id="manpower"
                            min="0"
                            step="1"
                            defaultValue={data?.manpower}
                            onChange={(e) => {
                              onInputChange(e);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row col-md-12">
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          SMV:
                        </label>
                        <div className="col-md-6">
                          <input
                            type="number"
                            style={inputStyle}
                            name="smv"
                            id="smv"
                            min="0"
                            step="1"
                            defaultValue={data?.smv}
                            onChange={(e) => {
                              onInputChange(e);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Efficiency (%):
                        </label>
                        <div className="col-md-6">
                          <input
                            type="number"
                            style={inputStyle}
                            name="efficiency"
                            id="efficiency"
                            min="0"
                            step="1"
                            defaultValue={data?.efficiency}
                            onChange={(e) => {
                              onInputChange(e);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-row col-md-12">
                  <div className="form-group col-md-6">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Working Hours:
                        </label>
                        <div className="col-md-6">
                          <input
                            type="number"
                            style={inputStyle}
                            name="workingHour"
                            id="workingHour"
                            min="0"
                            step="1"
                            defaultValue={data?.workingHour}
                            onChange={(e) => {
                              onInputChange(e);
                            }}
                            ref={register({ required: true })}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-row  col-md-12">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={CalculationLineNo}
                        // disabled={masterId}
                        // disabled={approved === 0 ? false : true}
                      >
                        {" "}
                        <i className="fa fa-search"></i>
                        Find
                      </button>
                      <button className="btn btn-danger" onClick={resetForm}>
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                      <button
                        type="button"
                        className="btn btn-info"
                        onClick={backToList}
                        data-toggle="tooltip"
                        data-placement="Back"
                        title="Close"
                      >
                        <i className="fa fa-arrow-left"> </i> Back
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {show && (
                <>
                  <div className="form-row col-md-2 bg-primary text-white">
                    <div className="row col-md-12">
                      <div className="col-md-12 pt-5">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              PPH:
                            </label>
                            <div className="col-md-6">
                              <input
                                readOnly
                                type="number"
                                style={inputStyle}
                                name="pph"
                                id="pph"
                                step="1"
                                value={pph == undefined ? 0 : pph}
                                // onChange={onInputChange}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row col-md-12">
                      <div className="col-md-12">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              Need Line:
                            </label>
                            <div className="col-md-6">
                              <input
                                type="number"
                                style={inputStyle}
                                name="needline"
                                id="needline"
                                min="0"
                                step="1"
                                value={needLine ? needLine : 0}
                                onChange={(e) => {
                                  onInputChange(e);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row col-md-12">
                      <div className="col-md-12">
                        <div className="form-horizontal">
                          <div className="row form-group">
                            <label className="col-md-6 control-label">
                              Per Line Quantity:
                            </label>
                            <div className="col-md-6">
                              <input
                                type="number"
                                style={inputStyle}
                                name="perlineqty"
                                id="perlineqty"
                                min="0"
                                step="1"
                                value={perLineQuantity ? perLineQuantity : 0}
                                onChange={(e) => {
                                  onInputChange(e);
                                }}
                                ref={register({ required: true })}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-row col-md-4">
                    <div
                      style={{
                        height: "350px",
                        width: "90%",
                        overflowY: "scroll",
                      }}
                    >
                      <table id="t01">
                        <tr>
                          <th>Line No</th>
                          <th> Start Date</th>
                          <th> Duration</th>
                          {/* <th> End Date</th> */}
                        </tr>

                        {lineNo &&
                          lineNo.map((element, idx) => {
                            return (
                              <tr key={idx + 300}>
                                <td>{element.value}</td>
                                <td>
                                  <input
                                    type="date"
                                    style={inputStyle}
                                    name="startDate"
                                    id="startDate"
                                    defaultValue={element.startDate}
                                    value={element.startDate}
                                    onChange={(e) => {

                                      // setData({ ...data, [e.target.name]: e.target.value });
                                      if (e.target.value < mainData[0].Date) {
                                        element.startDate = mainData[0].Date;
                                        element.Duration = mainData.length;
                                        setLineNo((data) => [...lineNo]);
                                        toast.error(
                                          "Date couldn't be less than Production Start date...!!!"
                                        );
                                        return;
                                      } else {
                                        if(e.target.value > data.productionEndDate){
                                          toast.error(
                                            "Date couldn't be greater than Production End date...!!!"
                                          );
                                          return;
                                        }else{
                                          element.startDate = e.target.value;
                                          setShowProcess(false);
                                          var EDate
                                          if(element.Status=0){
                                            EDate=element.EndDate;
                                          }else{
                                            EDate=lineNo[0].EndDate
                                          }
                                          instance
                                            .post(
                                              `ProductionPlanning/GetDuration/${
                                                encodeURIComponent(e.target.value)}/${
                                                  encodeURIComponent(EDate)}`
                                            )
                                            .then((resp) => {
                                              element.Duration = parseInt(resp.data.res);
                                              var duration=parseInt(resp.data.res);
                                            
                                              var addDuration = 0;
                                              instance
                                                .post(
                                                  `ProductionPlanning/GetDuration/${
                                                    encodeURIComponent(e.target.value)}/${
                                                      encodeURIComponent(element.startDate)}`
                                                )
                                                .then((res) => {
                                                  addDuration = parseInt(res.data.res)-1;
                                                  
                                                  if((lineNo.length)==element.value){
                                                    var lastIndexDuration=lineNo[lineNo.length - 1].PrevDuration;
                                                        if(duration>lineNo[lineNo.length - 1].PrevDuration){
                                                          lineNo[lineNo.length - 1].Duration=lineNo[lineNo.length - 1].PrevDuration;
                                                          lineNo[lineNo.length - 1].startDate=data.productionStartDate;
  
                                                        }
                                                        else{
                                                          lineNo[lineNo.length - 1].Status=0;
                                                          lineNo.push({
                                                            Duration:lastIndexDuration- lineNo[lineNo.length - 1].Duration,
                                                            
                                                            //(lineNo[lineNo.length - 1].Duration+addDuration)-lineNo[0].PrevDuration,
                                                          //  EndDate:endDatecalculation(lineNo[lineNo.length - 1].startDate,(lineNo[0].PrevDuration-element.Duration)-(lineNo[0].PrevDuration-lineNo[lineNo.length - 1].PrevDuration)),
                                                            PrevDuration:lastIndexDuration- lineNo[lineNo.length - 1].Duration,
                                                            Status:1,
                                                            startDate:data.productionStartDate,
                                                            value:lineNo.length +1
                                                          })
                                                        }
                                                   
  
  
                                                  }else{
                                                    if((lineNo[lineNo.length - 1].Duration+addDuration)>lineNo[0].PrevDuration){
                                                      lineNo[lineNo.length - 1].Duration=lineNo[0].PrevDuration;
                                                      lineNo[lineNo.length - 1].Status=0;
                                                   //  lineNo[lineNo.length - 1].EndDate=  endDatecalculation(lineNo[lineNo.length - 1].startDate,lineNo[lineNo.length - 1].Duration);
                                                      lineNo.push({
                                                        Duration:(lineNo[0].PrevDuration-element.Duration)-(lineNo[0].PrevDuration-lineNo[lineNo.length - 1].PrevDuration),
                                                        
                                                        //(lineNo[lineNo.length - 1].Duration+addDuration)-lineNo[0].PrevDuration,
                                                      //  EndDate:endDatecalculation(lineNo[lineNo.length - 1].startDate,(lineNo[0].PrevDuration-element.Duration)-(lineNo[0].PrevDuration-lineNo[lineNo.length - 1].PrevDuration)),
                                                        PrevDuration:(lineNo[0].PrevDuration-element.Duration)-(lineNo[0].PrevDuration-lineNo[lineNo.length - 1].PrevDuration),
                                                        Status:1,
                                                        startDate:lineNo[lineNo.length - 1].startDate,
                                                        value:lineNo.length +1
                                                      })
                                                    
      
                                                    }else{
                                                      lineNo[lineNo.length - 1].Duration=lineNo[lineNo.length - 1].Duration+addDuration;
                                                      lineNo[lineNo.length - 1].PrevDuration=lineNo[lineNo.length - 1].PrevDuration+addDuration;
                                                     //lineNo[lineNo.length - 1].EndDate=endDatecalculation(lineNo[lineNo.length - 1].startDate,(lineNo[lineNo.length - 1].Duration+addDuration));
                                                    }
                                                  }
                                                
                                                
                                                  setLineNo((data) => [...lineNo]);
                                                });
                                             
                                                setLineNo((data) => [...lineNo])
                                                
                                            });
                                        }
                                       
                                      }
                                    }}
                              
                                    ref={register({ required: true })}
                                  />
                                </td>
                                <td>{element.Duration}</td>
                                {/* <td>
                                  {" "}
                                  <h6>{element.EndDate}</h6>
                                </td> */}
                              </tr>
                            );
                          })}
                      </table>
                    </div>
                    <button
                        className="btn btn-primary"
                        style={{ color: "lightyellow" }}
                        onClick={handleProcess}
                      >
                        {" "}
                        <i className="fa fa-refresh"></i>
                        Process
                      </button>
                    <DownloadTableExcel
                      filename="Line Data"
                      sheet="Line Info"
                      currentTableRef={tableRef.current}
                    >
                      <button
                        className="btn btn-info"
                        style={{ color: "lightyellow" }}
                      >
                        {" "}
                        <i className="fa fa-file-excel-o"></i>
                        Download Excel
                      </button>
                    </DownloadTableExcel>
                  </div>
                </>
              )}
            </div>
            {mainData && (
              <>
                <div
                  ref={tableRef}
                  id="testTable"
                  style={{
                    width: "100%",
                    height: "500px",
                    overflowX: "auto",
                    border: "1px solid black",
                  }}
                >
                  <table>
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

                          border: "1px solid black",
                          background: "deeppink",
                        }}
                        key={1}
                      >
                        {/* <th
                          key={2}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            border: "1px solid black",
                           
                          }}
                        >
                          <h5>
                            {" "}
                            <b
                              style={{
                                font: "bold 12px Sans-Serif",
                                letterSpacing: "2px",
                                textTransform: "uppercase",
                                // background: "#369",
                                // color: "#fff",
                              }}
                            >
                              Line No
                            </b>
                          </h5>
                        </th> */}
                        {/* {mainData &&
                          mainData.map((element, idx) => {
                            return (
                              <th
                                key={idx + 300}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  border: "1px solid black",
                                  
                                  minWidth: "87px",
                                }}
                              >
                                <h5>
                                  {" "}
                                  <b
                                    style={{
                                      font: "bold 12px Sans-Serif",
                                      letterSpacing: "2px",
                                      textTransform: "uppercase",
                                      // background: "#369",
                                      //color: "#fff",
                                    }}
                                  >
                                    {element.Date}
                                  </b>
                                </h5>
                              </th>
                            );
                          })} */}
                      </tr>
                      <tr
                        style={{
                          textAlign: "center",

                          border: "1px solid black",
                        }}
                        key={20}
                      >
                        <th
                          key={50}
                          style={{
                            verticalAlign: "middle",
                            textAlign: "center",
                            border: "1px solid black",

                            background: "#3c8dbc",
                          }}
                        >
                          <h5>
                            {" "}
                            <b> Line No</b>
                          </h5>
                        </th>
                        {mainData &&
                          mainData.map((elements, idxxx) => {
                            return (
                              <th
                                key={idxxx + 600}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                  border: "1px solid black",

                                  background: "#3c8dbc",
                                  color: "#fff",
                                }}
                              >
                                <h5>
                                  {" "}
                                  <b
                                    style={{
                                      font: "bold 12px Sans-Serif",
                                      letterSpacing: "2px",
                                      textTransform: "uppercase",
                                    }}
                                  >
                                    Day- {idxxx + 1}
                                  </b>
                                </h5>
                              </th>
                            );
                          })}
                      </tr>
                      {loopCounter &&
                        loopCounter.map((elem, id) => {
                          return (
                            <tr
                              style={{
                                textAlign: "center",

                                border: "1px solid black",
                              }}
                              key={id}
                            >
                              <th
                                key={id + 300}
                                style={{
                                  verticalAlign: "middle",
                                  textAlign: "center",
                                }}
                              >
                                <h5>
                                  {" "}
                                  <b
                                    style={{
                                      font: "bold 12px Sans-Serif",
                                      letterSpacing: "2px",
                                      textTransform: "uppercase",
                                      //// background: "#369",
                                      // color: "#fff"
                                    }}
                                  >
                                    {elem}
                                  </b>
                                </h5>
                              </th>
                              {mainData &&
                                mainData.map((element, idx) => {
                                  return (
                                    <th
                                      key={idx + 300}
                                      style={{
                                        verticalAlign: "middle",
                                        textAlign: "center",
                                        border: "1px solid black",
                                      }}
                                    >
                                      <h5>
                                        {" "}
                                        <b
                                          style={{
                                            font: "bold 12px Sans-Serif",
                                            letterSpacing: "2px",
                                            textTransform: "uppercase",
                                            //// background: "#369",
                                            // color: "#fff"
                                          }}
                                        >
                                          {element.Target}
                                        </b>
                                      </h5>
                                    </th>
                                  );
                                })}
                            </tr>
                          );
                        })}
                      {extraData && (
                        <tr
                          style={{
                            textAlign: "center",

                            border: "1px solid black",
                          }}
                          key={10}
                        >
                          <th
                            key={300}
                            style={{
                              verticalAlign: "middle",
                              textAlign: "center",
                            }}
                          >
                            <h5>
                              {" "}
                              <b
                                style={{
                                  font: "bold 12px Sans-Serif",
                                  letterSpacing: "2px",
                                  textTransform: "uppercase",
                                  //// background: "#369",
                                  // color: "#fff"
                                }}
                              >
                                {needLine}
                              </b>
                            </h5>
                          </th>
                          {extraData &&
                            extraData.map((elemn, idxx) => {
                              return (
                                <th
                                  key={idxx + 300}
                                  style={{
                                    verticalAlign: "middle",
                                    textAlign: "center",
                                    border: "1px solid black",
                                  }}
                                >
                                  <h5>
                                    {" "}
                                    <b
                                      style={{
                                        font: "bold 12px Sans-Serif",
                                        letterSpacing: "2px",
                                        textTransform: "uppercase",
                                        //// background: "#369",
                                        // color: "#fff"
                                      }}
                                    >
                                      {elemn.Target}
                                    </b>
                                  </h5>
                                </th>
                              );
                            })}
                        </tr>
                      )}
                    </thead>
                  </table>
                  <br />
                  {showProcess && (
                  <div
                    className="form-row col-md-4"
                    style={{
                      height: "350px",
                      width: "90%",
                      overflowY: "scroll",
                    }}
                  >
                    <table id="t01">
                      <tr style={{ background: "green" }}>
                        <th>Line No</th>
                        <th> Start Date</th>
                        <th> Duration</th>
                        <th> End Date</th>
                      </tr>

                      {lineNo &&
                        lineNo.map((element, idx) => {
                          return (
                            <tr key={idx + 300}>
                              <td>
                                {" "}
                                <h6
                                  style={{
                                    color:
                                      element.Duration === element.PrevDuration
                                        ? "black"
                                        : "blue",
                                  }}
                                >
                                  {element.value}
                                </h6>
                              </td>
                              <td>
                                <h6
                                  style={{
                                    color:
                                      element.Duration === element.PrevDuration
                                        ? "black"
                                        : "blue",
                                  }}
                                >
                                  {element.startDate}
                                </h6>
                              </td>
                              <td>
                                {" "}
                                <h6
                                  style={{
                                    color:
                                      element.Duration === element.PrevDuration
                                        ? "black"
                                        : "blue",
                                  }}
                                >
                                  {element.Duration}
                                </h6>
                              </td>
                              <td>
                                {" "}
                                <h6
                                  style={{
                                    color:
                                      element.Duration === element.PrevDuration
                                        ? "black"
                                        : "blue",
                                  }}
                                >
                                  {element.EndDate}
                                </h6>
                              </td>
                            </tr>
                          );
                        })}
                    </table>
                  </div>

)}

                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProdLineCalculation;
