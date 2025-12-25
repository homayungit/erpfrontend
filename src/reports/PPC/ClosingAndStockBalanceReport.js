import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function ClosingAndStockBalanceReport() {
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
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

  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });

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
    loadCompany();
    loadBuyerOptions();
  }, []);
  const loadCompany = async () => {
    const res = await instance.post(
      `stock_balance_declaration/Get_ClosingAndStockBalanceCompany`
    );
    return setCompanyOption(res.data.res);
  };
  const loadBuyerOptions = async (companyid) => {
    const res = await instance.post(
      `stock_balance_declaration/Get_ClosingAndStockBalanceBuyer/${
        encodeURIComponent(companyid)}`
    );
    return setBuyerOption(res.data.res);
  };

  const handleChangeBuyer = async (companyid, value) => {
    var buyer = value;
    const res = await instance.post(
      `stock_balance_declaration/Get_ClosingAndStockBalanceSeason/${
        encodeURIComponent(companyid)}/${
          encodeURIComponent(buyer)}`
    );
    return setSeason(res.data.res);
  };
  //   const handleChangeStyle = (value) => {
  //     debugger;
  //     var buyer = selectedBuyer.value;
  //     var season = selectedSeason.value;
  //     instance
  //       .post(`Common/get_cutting_po/${buyer}/${season}/${value}`)
  //       .then((res) => setPo(res.data.res));
  //   };
  //   const handleChangeSeason = (value) => {
  //     debugger;
  //     var buyer = selectedBuyer.value;
  //     instance
  //       .post(`Common/get_cutting_style/${buyer}/${value}`)
  //       .then((res) => setStyleOption(res.data.res));
  //   };

  const handleChangeSeason = async (sgn, styl) => {
    const res = await instance.post(
      `stock_balance_declaration/Get_ClosingAndStockBalanceStyle/${
        encodeURIComponent(selectedCompany.value)}/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(sgn)}/${
              encodeURIComponent(styl)}`
    );
    return setStyleOption(res.data.res);
  };

  const handleChangeStyle = async (sgn, styl, po) => {
    return await instance
      .post(
        `stock_balance_declaration/Get_ClosingAndStockBalancePo/${
          encodeURIComponent(selectedCompany.value)}/${
            encodeURIComponent(selectedBuyer.value)}/${
              encodeURIComponent(sgn)}/${
                encodeURIComponent(styl)}/${
                  encodeURIComponent(po)}`
      )
      .then((res) => setPo(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setBuyerOption(null);
    setSeason(null);
    setStyleOption(null);
    setPo(null);
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
  };

  const handleViews = () => {
    debugger;
    const companyId = selectedCompany.value;
    const buyerId = selectedBuyer.value;
    const seasonId = selectedSeason.value;
    const styleId = selectedStyle.label;
    const po = selectedPo.label ? selectedPo.label : "";

    if (companyId && buyerId && seasonId && styleId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "PPC/ClosingAndStockBalance/ClosingAndStockBalance.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&companyId=" +
        companyId +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId +
        "&po=" +
        po;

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
                    <label className="control-label ">Company:</label>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            setBuyerOption(null);
                            setSeason(null);
                            setStyleOption(null);
                            setPo(null);
                            setSelectedBuyer({ value: "", label: "" });
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedPo({ value: "", label: "" });
                            // loadRequisitionNo(e.label);
                            loadBuyerOptions(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                          // isDisabled={
                          //   findClickedCount
                          //     ? findClickedCount > 0
                          //       ? true
                          //       : false
                          //     : ""
                          // }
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
                            setSeason(null);
                            setStyleOption(null);
                            setPo(null);
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });
                            setSelectedPo({ value: "", label: "" });

                            handleChangeBuyer(selectedCompany.value, e.value);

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

                              setStyleOption(null);
                              setPo(null);
                              setSelectedStyle({ value: "", label: "" });
                              setSelectedPo({ value: "", label: "" });

                              handleChangeSeason(e.value, 0);
                              handleChangeStyle(e.value, 0, 0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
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
                              setPo(null);
                              setSelectedPo({ value: "", label: "" });

                              handleChangeStyle(
                                selectedSeason.value,
                                e.value,
                                0
                              );
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                handleChangeSeason(selectedSeason.value, e);
                              }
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
                    <label className="col-md-4  control-label">Po :</label>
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
                            onInputChange={(e, value) => {
                              debugger;
                              if (value !== "") {
                                handleChangeStyle(
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  e
                                );
                              }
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-12">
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

export default ClosingAndStockBalanceReport;
