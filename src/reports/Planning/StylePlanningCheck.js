import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function StylePlanningCheck() {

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

    const [buyDateOption, setBuyDateOption] = useState();
  const [buyDates, setBuyDates] = useState({ label: "", value: "" });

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

  const loadBuyDate = async (seasonId) => {
    return instance
      .post(
        `Common/GetDropDownBuyDateByBuyerAndSeasonAndPOID/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(seasonId)}/${encodeURIComponent(0)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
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
       var buydate = buyDates.label || 0;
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
              encodeURIComponent(buydate)}/${
                encodeURIComponent(job)}`)
      .then((res) => setPo(res.data.res));
  };
const handleChangeJob  = (job) => {
    var buyer = selectedBuyer.value;
    var season= selectedSeason.value;
    var style= selectedStyle.value;
    var operation = selectedOperation.label;
    var buydate = buyDates.label || 0;
    // var job =   selectedJob.value == undefined || selectedJob.value ==''? job : selectedJob.value;
  
      instance
      .post(`Common/get_planned_po_by_operation_buyer_season_style_and_job/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(operation)}/${
              encodeURIComponent(buydate)}/${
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
    

    const BuyerId = selectedBuyer.value;
    const SeasonId = selectedSeason.value;
    const StyleId=selectedStyle.value;
    const Operation =selectedOperation.label;
    
    const JobId = selectedJob.value == undefined || selectedJob.value ==''?0: selectedJob.value;
    const Po=  selectedPo.label == undefined || selectedPo.label==''?0:selectedPo.label;
    const buyDate=buyDates.label || "";
   


    if (BuyerId && SeasonId && StyleId && Operation) {
      debugger
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Planning/PlanningBoardDetailsFindings/apPlanningBoardDetailsFindings.aspx?";
      src = src + "tkcnfrce=" + Token + 
         "&BuyerId=" + BuyerId+
         "&SeasonId=" +  SeasonId +
         "&StyleId=" + StyleId+
         "&Operation=" + Operation+
         "&buydate=" +buyDate+
         "&JobId=" + JobId+
         "&Po=" + Po;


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
                              loadBuyDate(e.value);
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
                 Buy Date:
                    </label>
                    <div className="col-md-7 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={buyDateOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setBuyDates({
                        value: e.value,
                        label: e.label
                      });
                    }}
                    value={{
                      value: buyDates.value,
                      label: buyDates.label,
                    }}
                  />
                )}
                name="buyDate"
                control={control}
                defaultValue={null}
              />
              </div>
            </div>
          </div>
        </div>
             
              <div className="form-group col-md-3">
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Operation :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={operationOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedOperation({
                                label: e.label,
                                value: e.value,
                              });
                             
                              setSelectedJob({ value: "", label: "" });
                              setSelectedPo({ value: "", label: "" });
                              handleChangeOperation(e.label,0);
                            }}
                            value={{
                              value: selectedOperation.value,
                              label: selectedOperation.label,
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
                      Job :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="po"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={jobOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedJob({
                                label: e.label,
                                value: e.value,
                              });
                          
                             setSelectedPo({ value: "", label: "" });
                              handleChangeJob(e.value);
                            }}
                            value={{
                              value: selectedJob.value,
                              label: selectedJob.label,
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

export default StylePlanningCheck;
