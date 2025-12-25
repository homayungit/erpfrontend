import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

const FabricRelaxationReport = () => {
  const [fromdates, setFromDates] = useState("");
  const [todates, setToDates] = useState("");

  const [reportTypeOption, setReportTypeOption] = useState([
    {
      label: "Table Utilization Details",
      value: 1,
    },
    {
      label: "Table Utilization Summary",
      value: 2,
    },
  ]);
  const [selectedReportTypeId, setSelectedReportTypeId] = useState({
    label: "",
    value: "",
  });
  const [companyOption, setCompanyOption] = useState();
  const [selectedCompanyId, setSelectedCompanyId] = useState({
    label: "",
    value: "",
  });
  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });

  const [invoiceOption, setInvoiceOption] = useState();
  const [selectedInvoiceId, setSelectedInvoiceId] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyerId, setSelectedBuyerId] = useState({
    label: "",
    value: "",
  });

  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeasonId, setSelectedSeasonId] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState();
  const [selectedStyleId, setSelectedStyleId] = useState({
    label: "",
    value: "",
  });

  const [fabricColorOption, setFabricColorOption] = useState();
  const [selectedFabricColorId, setSelectedFabricColorId] = useState({
    label: "",
    value: "",
  });

  const [relaxationTypeOption, setRelaxationTypeOption] = useState([
    {
      label: "Manual",
      value: 1,
    },
    {
      label: "Auto",
      value: 2,
    },
  ]);
  const [selectedRelaxationTypeId, setSelectedRelaxationTypeId] = useState({
    label: "",
    value: "",
  });

  const [comments, setComments] = useState("");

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
    loadCompanyId();
  }, []);

  const loadCompanyId = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloorId = (companyLabel) => {
    const company = encodeURIComponent(companyLabel);

    return instance
      .post(`Common/getFloorByCompany/${company}`)
      .then((res) => setFloorItemOption(res.data.res));
  };

  const loadInvoiceFunc = (companyId, floorId) => {
    const company = encodeURIComponent(companyId);
    const floor = encodeURIComponent(floorId);

    return instance
      .post(
        `fabricRelaxation/get_fabricrelaxation_invoice_by_company_floor/${company}/${floor}`
      )
      .then((res) => setInvoiceOption(res.data.res));
  };

  const loadBuyerFunc = (companyId, floorId, invoice = 0) => {
    const company = encodeURIComponent(companyId);
    const floor = encodeURIComponent(floorId);
    const invoiceTxt = invoice
      ? encodeURIComponent(invoice)
      : encodeURIComponent(0);

    return instance
      .post(
        `fabricRelaxation/get_fabricrelaxation_buyer_by_company_floor_invoice/${company}/${floor}/${invoiceTxt}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonFunc = (invoice, buyerId) => {
    const invoiceTxt = encodeURIComponent(invoice);
    const buyer = encodeURIComponent(buyerId);

    return instance
      .post(
        `fabricRelaxation/get_fabricrelaxation_season_by_invoice_buyer/${invoiceTxt}/${buyer}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyleFunc = (invoice, buyerId, seasonId) => {
    const invoiceTxt = encodeURIComponent(invoice);
    const buyer = encodeURIComponent(buyerId);
    const season = encodeURIComponent(seasonId);

    return instance
      .post(
        `fabricRelaxation/get_fabricrelaxation_style_by_invoice_buyer_season/${invoiceTxt}/${buyer}/${season}`
      )
      .then((res) => setStyleOption(res.data.res))
      .catch((error) => {
        console.log("error to fetch Style: ", error?.message);
      });
  };

  const loadFabricColorFunc = (invoice, buyerId, seasonId, style) => {
    const invoiceTxt = encodeURIComponent(invoice);
    const buyer = encodeURIComponent(buyerId);
    const season = encodeURIComponent(seasonId);
    const styleTxt = encodeURIComponent(style);

    return instance
      .post(
        `fabricRelaxation/get_fabricrelaxation_fabriccolor_by_invoice_buyer_season/${invoiceTxt}/${buyer}/${season}/${styleTxt}`
      )
      .then((res) => setFabricColorOption(res.data.res));
  };

  const resetForm = (e) => {
    setSelectedCompanyId({ label: "", value: "" });
    setSelectedFloorId({ label: "", value: "" });
    setSelectedInvoiceId({ label: "", value: "" });
    setSelectedBuyerId({ label: "", value: "" });
    setSelectedSeasonId({ label: "", value: "" });
    setSelectedStyleId({ label: "", value: "" });
    setSelectedFabricColorId({ label: "", value: "" });
    setSelectedRelaxationTypeId({ label: "", value: "" });

    setFloorItemOption([]);
    setInvoiceOption([]);
    setBuyerOption([]);
    setSeasonOption([]);
    setStyleOption([]);
    setFabricColorOption([]);
    setComments("");

    setFromDates("");
    setToDates("");
    reset();
  };

  const handleViews = () => {
    const fromDate = encodeURIComponent(fromdates);
    const toDate = encodeURIComponent(todates);
    const companyId = encodeURIComponent(selectedCompanyId?.value);
    const floorId = encodeURIComponent(selectedFloorId.value ?? "0");
    const buyerId = encodeURIComponent(selectedBuyerId.value ?? "0");
    const seasonId = encodeURIComponent(selectedSeasonId.value ?? "0");
    const color = encodeURIComponent(selectedFabricColorId.label ?? "0");
    const style = encodeURIComponent(selectedStyleId.label ?? "0");
    const relaxationType = encodeURIComponent(
      selectedRelaxationTypeId.value ?? "0"
    );
    const userComments = encodeURIComponent(comments ?? "");

    const reportURL = "StoreRoom/FabricRelaxation/FabricRelaxation.aspx?";
    if (fromDate && toDate && companyId && floorId) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + reportURL;
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&fromdate=" +
        fromDate +
        "&todate=" +
        toDate +
        "&companyId=" +
        companyId +
        "&floorId=" +
        floorId +
        "&buyerId=" +
        buyerId +
        "&style=" +
        style +
        "&color=" +
        color +
        "&seasonId=" +
        seasonId +
        "&relaxationType=" +
        relaxationType +
        "&comments=" +
        userComments;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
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
                    <label className="control-label required">Company:</label>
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
                            loadFloorId(e.label);
                            setSelectedCompanyId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedFloorId({ label: "", value: "" });
                            setSelectedInvoiceId({ label: "", value: "" });
                            setSelectedBuyerId({ label: "", value: "" });
                            setSelectedSeasonId({ label: "", value: "" });
                            setSelectedStyleId({ label: "", value: "" });
                            setSelectedFabricColorId({ label: "", value: "" });

                            setInvoiceOption([]);
                            setBuyerOption([]);
                            setSeasonOption([]);
                            setStyleOption([]);
                            setFabricColorOption([]);
                          }}
                          value={{
                            value: selectedCompanyId.value,
                            label: selectedCompanyId.label,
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
                    <label className="control-label required">Floor:</label>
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

                            loadInvoiceFunc(selectedCompanyId.value, e.value);
                            loadBuyerFunc(selectedCompanyId.value, e.value);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedInvoiceId({ label: "", value: "" });
                            setSelectedBuyerId({ label: "", value: "" });
                            setSelectedSeasonId({ label: "", value: "" });
                            setSelectedStyleId({ label: "", value: "" });
                            setSelectedFabricColorId({ label: "", value: "" });

                            setSeasonOption([]);
                            setStyleOption([]);
                            setFabricColorOption([]);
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
                    <label className="control-label">Invoice:</label>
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
                          options={invoiceOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadBuyerFunc(
                              selectedCompanyId.value,
                              selectedFloorId.value,
                              e.value
                            );
                            setSelectedInvoiceId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedBuyerId({ label: "", value: "" });
                            setSelectedSeasonId({ label: "", value: "" });
                            setSelectedStyleId({ label: "", value: "" });
                            setSelectedFabricColorId({ label: "", value: "" });

                            setSeasonOption([]);
                            setStyleOption([]);
                            setFabricColorOption([]);
                          }}
                          value={{
                            value: selectedInvoiceId.value,
                            label: selectedInvoiceId.label,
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);

                            loadSeasonFunc(selectedInvoiceId.label, e.value);
                            setSelectedBuyerId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedSeasonId({ label: "", value: "" });
                            setSelectedStyleId({ label: "", value: "" });
                            setSelectedFabricColorId({ label: "", value: "" });

                            setStyleOption([]);
                            setFabricColorOption([]);
                          }}
                          value={{
                            value: selectedBuyerId.value,
                            label: selectedBuyerId.label,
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
                    <label className="control-label">Season:</label>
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
                          options={seasonOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadStyleFunc(
                              selectedInvoiceId.label,
                              selectedBuyerId.value,
                              e.value
                            );
                            setSelectedSeasonId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedStyleId({ label: "", value: "" });
                            setSelectedFabricColorId({ label: "", value: "" });

                            setFabricColorOption([]);
                          }}
                          value={{
                            value: selectedSeasonId.value,
                            label: selectedSeasonId.label,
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
                    <label className="control-label">Style:</label>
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
                          options={styleOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadFabricColorFunc(
                              selectedInvoiceId.label,
                              selectedBuyerId.value,
                              selectedSeasonId.value,
                              e.label
                            );

                            setSelectedStyleId({
                              label: e.label,
                              value: e.value,
                            });

                            setSelectedFabricColorId({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedStyleId.value,
                            label: selectedStyleId.label,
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
                    <label className="control-label">Fabric Color:</label>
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
                          options={fabricColorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFabricColorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFabricColorId.value,
                            label: selectedFabricColorId.label,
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
                    <label className="control-label">Relaxation Type:</label>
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
                          options={relaxationTypeOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedRelaxationTypeId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedRelaxationTypeId.value,
                            label: selectedRelaxationTypeId.label,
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
                    <label className="control-label">Comments:</label>
                  </div>
                  <div className="col-lg-7">
                    <textarea
                      id="remarks"
                      name="remarks"
                      rows="2"
                      style={{ width: "100%" }}
                      value={comments}
                      onChange={(e) => {
                        setComments(e.target.value);
                      }}
                    ></textarea>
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
};

export default FabricRelaxationReport;
