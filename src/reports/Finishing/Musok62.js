import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function Musok62() {

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [operationOption, setOperationOption] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  
  const [jobOption, setJobOption] = useState(null);
  const [selectedJob, setSelectedJob] = useState({
    label: "",
    value: "",
  });
  
  const[po,setPo]=useState(null);
  const[selectedPo,setSelectedPo]=useState({label:"",value:""})
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "35px",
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

  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/get_planned_buyer")
      .then((res) => setBuyerOption(res.data.res));
  };



  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/get_planned_season_by_buyer/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };


  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(`Common/get_planned_style_by_season_and_buyer/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(value)}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    var buyer = selectedBuyer.value;
    var season=selectedSeason.value
   
    instance
      .post(`Common/get_planned_operation_by_buyer_season_style/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(value)}`)
      .then((res) => setOperationOption(res.data.res));
  };

  const handleChangeOperation = (operation,job) => {
    var buyer = selectedBuyer.value;
    var season= selectedSeason.value;
    var style= selectedStyle.value;
    var operation = operation;
    var job =  selectedJob.value == undefined || selectedJob.value ==''? job : selectedJob.value;
   
    instance
      .post(`Common/get_planned_job_by_operation_buyer_season_style/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(operation)}`)
      .then((res) => setJobOption(res.data.res));

      instance
      .post(`Common/get_planned_po_by_operation_buyer_season_style_and_job/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(operation)}/${
                encodeURIComponent(job)}`)
      .then((res) => setPo(res.data.res));
  };
const handleChangeJob  = (job) => {
    var buyer = selectedBuyer.value;
    var season= selectedSeason.value;
    var style= selectedStyle.value;
    var operation = selectedOperation.label;
    // var job =   selectedJob.value == undefined || selectedJob.value ==''? job : selectedJob.value;
   
      instance
      .post(`Common/get_planned_po_by_operation_buyer_season_style_and_job/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(operation)}/${
                encodeURIComponent(job)}`)
      .then((res) => setPo(res.data.res));
  };
  

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSeason(null);
    setSelectedStyle({ value: "", label: "" });
    setStyleOption(null);
    setSelectedOperation({value: "", label: "" });
    setOperationOption(null);
    setSelectedJob({value: "", label: "" });
    setJobOption(null);
    setSelectedPo({ value: "", label: "" });
    setPo(null);
  };

  const handleViews = () => {
    
debugger
    const buyerid = selectedBuyer.value;
    const seasonid = selectedSeason.value;
    const styleid=selectedStyle.value;
    const fromdate =fromdates;
    const todate = todates;
    
   

    if (buyerid && seasonid && styleid && fromdate && todate) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Finishing/Musok62/Musok62.aspx?";
      src = src + "tkcnfrce=" + Token + 
         "&buyerid=" + buyerid+
         "&seasonid=" +  seasonid +
         "&styleid=" + styleid+
         "&fromdate=" + fromdate+
         "&todate=" + todate;
       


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
             
              
              <div className="form-group col-md-4">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                            setSelectedOperation({ value: "", label: "" });
                            setSelectedJob({ value: "", label: "" });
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
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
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
                              handleChangeSeason(e.value);
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedOperation({ value: "", label: "" });
                              setSelectedJob({ value: "", label: "" });
                              setSelectedPo({ value: "", label: "" });
                            
                              setStyleOption(null);
                              setOperationOption(null);
                              setJobOption(null);
                              setPo(null);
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


             
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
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
                              
                              setSelectedOperation({ value: "", label: "" });
                              setSelectedJob({ value: "", label: "" });
                              setSelectedPo({ value: "", label: "" });
                             
                              setOperationOption(null);
                              setJobOption(null);
                              setPo(null);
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

             


            </div>
            <div className="form-row">

            <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                    <label className="control-label required">
                          From Date:
                        </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        value={fromdates}
                        onChange={(e) => {
                          setFromDates(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-4">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                    <label className="control-label required">
                          To Date:
                        </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="date"
                        style={inputStyle}
                        name="todate"
                        id="todate"
                        value={todates}
                        onChange={(e) => {
                          setToDates(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

              <div className="form-group col-md-4">
                <div className="pull-left" style={{ marginRight: "1.5em" }}>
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

export default Musok62;
