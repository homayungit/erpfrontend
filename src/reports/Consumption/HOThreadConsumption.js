import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";
require("../../views/Store/GrnIssue/issue.css");

function HOThreadConsumption() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [bulkStyle, setBulkStyle] = useState("0");

  const [supplierNameOption, setSupplierNameOption] = useState();
  const [selectedSupplierName, setSelectedSupplierName] = useState({
    label: "",
    value: 0,
  });
      const [yearOption, setYearOption] = useState([]);
      const [selectedYear, setSelectedYear] = useState({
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
    loadSupplierNameOptions(0, 0, 0);
  }, []);


  const loadBuyerOptions = () => {
        instance
          .post(`HoThread/get_ho_thread_buyer_complete/${"0"}`)
          .then((res) => {
            setBuyerOption(res.data.res);
          });
  };


  const loadYear = (reqno, buyer) => {
        instance
          .post(`HoThread/get_ho_thread_year_complete/${"0"}/${buyer}`)
          .then((res) => {
            setYearOption(res.data.res);
          });
      };

  
      const handleChangeBuyer = (req, buyer, year) => {
        instance
          .post(
            `HoThread/get_ho_thread_season_complete/${encodeURIComponent(req)}/${encodeURIComponent(buyer)}/${encodeURIComponent(year)}`
          )
          .then((res) => {
            setSeasonOption(res.data.res);
          });
      };

    const loadStyle = ( req, buyerId, year, seasonId) => {
      return instance
        .post(
          `HoThread/get_ho_thread_style_complete/${encodeURIComponent(req)}/${encodeURIComponent(buyerId)}/${encodeURIComponent(year )}/${encodeURIComponent(seasonId)}`
        )
        .then((res) => {
          setStyleOption(res.data.res);
        });
    };



  const loadSupplierNameOptions = (byr, sgn, styl) => {
    setSelectedSupplierName({ label: "", value: 0 });

    var buyerid = byr;
    var seasonid = sgn;
    var style = styl;

    instance
      .post(
        `MaterialsReceive/get_thread_supplier_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(style)}`
      )
      .then((res) => setSupplierNameOption(res.data.res));
    setSelectedSupplierName({ label: "", value: 0 });
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setSupplierNameOption([]);
    setSelectedSupplierName({ label: "", value: 0 });

    setStyleOption([]);
    setSelectedStyle([]);
    setBulkStyle("0");
  };

  const handleViews = () => {
    debugger;
    if (selectedBuyer.value > 0) {
      var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
      var seasonid = selectedSeason.value ? selectedSeason.value : 0;
      var styleid = selectedStyle.value ? selectedStyle.value : 0;
      var supplierid = selectedSupplierName.value
        ? selectedSupplierName.value
        : 0;

      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "Consumption/HOThreadConsumption/HOThreadConsumption.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&supplierid=" +
        supplierid;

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

    <div className="form-group col-md-2">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedSeason({ label: "", value: 0 });
                              setSelectedStyle({ label: "", value: 0 });
                              loadYear("0", e.value);
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-2">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Year:</label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={yearOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedYear({
                            label: e.label,
                            value: e.value,
                          });

                          setSeasonOption([]);
                          setSelectedSeason({ label: "", value: "" });
                          setStyleOption([]);
                          setSelectedStyle([]);
                          handleChangeBuyer('0', selectedBuyer.value, e.value);
                        
                        }}
                        value={{
                          value: selectedYear.value,
                          label: selectedYear.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">
                      Season:
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              loadStyle('0',selectedBuyer.value, selectedYear.value, e.value);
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

              
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption}
                          onChange={(val) => {
                            setSelectedStyle({
                              label: val.label,
                              value: val.value,
                            });
                          }}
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
                <div className="pull-right" style={{ marginRight: "2.5em" }}>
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

export default HOThreadConsumption;
