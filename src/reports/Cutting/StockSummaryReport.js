import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function StockSummaryReport() {
  //   const [fromdates, setFromDates] = useState(null);
  //   const [todates, setToDates] = useState(null);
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

  const [styleValue, setStyleValue] = useState(null);

  // const [po, setPo] = useState(null);
  //const [selectedPo, setSelectedPo] = useState({ label: "", value: "" })
  //   const [floorItemOption, setFloorItemOption] = useState();
  //   const [selectedFloorId, setSelectedFloorId] = useState({
  //     label: "",
  //     value: "",
  //   });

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
  const { register, control, reset } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    // loadFloorId();
    //loadPo(0);
  }, []);

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  //   const loadFloorId = () => {
  //     return instance
  //       .post("Common/get_floor_id")
  //       .then((res) => setFloorItemOption(res.data.res));
  //   };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    var id = value;
    instance
      .post(`Common/GetDropDownStylebyBuyerId/${id}`)
      .then((res) => setStyleValue(res.data.res));
  };

  const handleChangeSeason = (value) => {
    debugger;
    var buyer = selectedBuyer.value;
    instance
      .post(`Common/get_cut_Sewing_Input_style/${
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
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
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
    setSelectedBuyer({ label: "", value: "" });

    setSelectedStyle({ value: "", label: "" });
    setStyleOption(null);
    reset({ buyer: null, addnodeafter: "" });
  };

  const handleViews = () => {
    // const fromdate = fromdates;
    // const todate = todates;
    const buyerId = selectedBuyer.value;
    // const seasonId = selectedSeason.value;
    const styleId = selectedStyle.value;
    // const floorId = selectedFloorId.label;
    // const po = selectedPo.label;

    debugger;
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Cutting/StockSummaryReport/StockSummary.aspx?";
    src =
      src + "tkcnfrce=" + Token + "&buyerId=" + buyerId + "&styleId=" + styleId;
    // "&floorId=" +
    // floorId +
    // "&po=" +
    // po;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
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
                    <label className="control-label ">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);
                            // reset({season=""});
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            //how to access label here?
                            value: value,
                            label: value,
                          }}
                          defaultValue={{
                            //how to access label here?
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label ">Style:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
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
                          options={styleValue ? styleValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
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

export default StockSummaryReport;
