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

function ThreadConsumption() {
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
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
  };
  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setBulkStyle("0");
    setStyleOption([]);
    setSelectedSupplierName({ label: "", value: 0 });
    setSupplierNameOption([]);

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  // const loadStyle = (byr, season) => {
  //   debugger;
  //   // setBulkStyle("0");
  //   setSelectedStyle([]);
  //   setStyleOption([]);

  //   var buyerid = byr;
  //   var seasonid = season ? season : 0;
  //   instance
  //     .post(`Grn/GetDropDownByBuyerSeason/${
  //       encodeURIComponent(buyerid)}/${
  //         encodeURIComponent(seasonid)}`)
  //     .then((res) => setStyleOption(res.data.res));
  // };
  const loadStyle = (buyerId, seasonId) => {
    setSelectedStyle([]);
    setStyleOption([]);

    var buyerid = buyerId;
    var seasonid = seasonId ? seasonId : 0;
    return instance
      .post(
        `MaterialsReceive/get_consumption_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (value) => {
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/GetDropDownOrderGroup/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => console.log("Changed Style"));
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
        ReportBaseURL + "Consumption/ThreadConsumption/ThreadConsumption.aspx?";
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
            <div className="form-row">
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            handleChangeBuyer(e.value);
                            loadStyle(e.value, 0);

                            loadSupplierNameOptions(e.value, 0, 0);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="seasonid"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOption}
                            onChange={(e) => {
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              loadSupplierNameOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                e.value,
                                0
                              );
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Style:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="Style"
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              loadSupplierNameOptions(
                                selectedBuyer.value ? selectedBuyer.value : 0,
                                selectedSeason.value ? selectedSeason.value : 0,
                                e.value
                              );
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-md-4 text-right">
                    <label className="control-label ">Supplier:</label>
                  </div>
                  <div className="col-md-8">
                    <Controller
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={supplierNameOption ? supplierNameOption : []}
                          onChange={(e) => {
                            setSelectedSupplierName({
                              label: e.label,
                              value: e.value,
                            });
                            /*
                            loadInvoiceOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );
                            loadConsignmentOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value,
                              0
                            );
                            loadItemPdmCodeOptions(
                              selectedBuyer.value ? selectedBuyer.value : 0,
                              selectedSeason.value ? selectedSeason.value : 0,
                              selectedStyle.label ? selectedStyle.label : 0,
                              e.value
                            );*/
                          }}
                          value={{
                            value: selectedSupplierName.value,
                            label: selectedSupplierName.label,
                          }}
                          // isDisabled={data.length > 0 && true}
                        />
                      )}
                      name="buyerid"
                      control={control}
                      ref={register({ required: true })}
                      // isDisabled={data.length>0}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="pull-right">
                  <button
                    className="btn btn-primary rounded"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    className="btn btn-danger rounded"
                    onClick={resetForm}
                  >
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

export default ThreadConsumption;
