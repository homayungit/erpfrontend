
import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function BuyerWiseOrderQty() {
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
    loadBuyerOptions();
  }, []);
  const loadCompany = async () => {
    const res = await instance.post(
      `stock_balance_declaration/Get_ClosingAndStockBalanceCompany`
    );
    return setCompanyOption(res.data.res);
  };
  const loadBuyerOptions = async () => {
    return instance
      .post(`Common/GetDropDownBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = async (value) => {
    var buyerId = value ? value : "";
    
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyerId)}`)
      .then((res) => setSeason(res.data.res));
 
  };

  const handleChangeSeason = async (buyer, season ) => {

    var param1 = buyer ? buyer : "";
    var param2 = season ? season : "";


    instance
      .post(`Common/getStyleBuyerSeason/${
      encodeURIComponent(param1)}/${
        encodeURIComponent(param2)}`)
      .then((res) => setStyleOption(res.data.res));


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
    setCompanyOption(null);
    setBuyerOption(null);
    setSeason(null);
    setStyleOption(null);
    setPo(null);
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedPo({ value: "", label: "" });
    loadBuyerOptions();
  };

  const handleViews = () => {
    //debugger;
    const buyerId = selectedBuyer.value ? selectedBuyer.value : "";
    const seasonId = selectedSeason.value ? selectedSeason.value  : "";
    const styleId = selectedStyle.value ? selectedStyle.value: "";

    //console.log("handleViews : "+buyerId+" , "+seasonId+" , "+styleId)

    if (buyerId) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL + "PPC/BuyerWiseOrderQty/BuyerWiseOrderQty.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerId=" +
        buyerId +
        "&seasonId=" +
        seasonId +
        "&styleId=" +
        styleId;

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
                            setSeason(null);
                            setStyleOption(null);
                            setSelectedSeason({ value: "", label: "" });
                            setSelectedStyle({ value: "", label: "" });

                            handleChangeBuyer(e.value);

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
                    <label className="col-md-4  control-label ">Season :</label>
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
                              setSelectedStyle({ value: "", label: "" });

                              handleChangeSeason(selectedBuyer.value, e.value);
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
                    <label className="col-md-4  control-label ">Style :</label>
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

export default BuyerWiseOrderQty;

