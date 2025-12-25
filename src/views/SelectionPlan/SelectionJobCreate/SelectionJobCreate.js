import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function SelectionJobCreate() {
  const history = useHistory();
  const globalValue = useContext(GlobalValue);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [isByrDKT, setIsByrDKT] = useState(null);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [brandOption, setBrandOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState({ label: "", value: "" });
  const [yearOptions, setYearOptions] = useState(null);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: "" });
  const [seasonOptions, setSeasonOptions] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [monthOptions, setMonthOptions] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState({ label: "", value: "" });
  const [zoneOptions, setZoneOptions] = useState(null);
  const [selectedZone, setSelectedZone] = useState({ label: "", value: "" });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [modelOptions, setModelOptions] = useState(null);
  const [selectedModel, setSelectedModel] = useState({ label: "", value: "" });

  const [jobNo, setjobNo] = useState("");
  const [jobDetailsList, setJobDetailsList] = useState([]);
  const [manPower, setManPower] = useState("");
  const [machines, setMachines] = useState("");
  const [workhr, setWorkhr] = useState("");
  const [efficiency, setEfficiency] = useState("");
  const [smv, setSMV] = useState("");
  const [quantity, setQuantity] = useState("");

  var columns = [
    { title: "projSelDetailsId", field: "projSelDetailsId", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    { title: "Brand", field: "brandName" },
    { title: "Zone", field: "zoneName" },
    { title: "Model", field: "model" },
    { title: "Style", field: "styleName" },
    { title: "Gmt Item", field: "gmtItem" },
    { title: "SMV", field: "smv", type: "numeric" },
    { title: "Efficiency", field: "efficiency", type: "numeric" },
    { title: "Job Qty", field: "jobQty", type: "numeric" },
    { title: "Available Qty", field: "avlQty", type: "numeric" },
    {
      title: "Take Qty",
      field: "takeQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.takeQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              if (!props.tableData.checked) {
                setJobDetailsList(
                  jobDetailsList.map((el) =>
                    el.projSelDetailsId === props.projSelDetailsId
                      ? { ...el, takeQty: "" }
                      : el
                  )
                );
                toast.error("Select List Item First !");
                return;
              } else if (parseInt(e.target.value) > parseInt(props.avlQty)) {
                toast.error("Value can't be more than available quantity !");
                return;
              } else {
                // var eff = 0,
                //   sm = 0,
                var qt = 0;
                jobDetailsList.forEach((element) => {
                  if (element.projSelDetailsId === props.projSelDetailsId) {
                    element.takeQty = parseInt(e.target.value);
                  }
                  if (element.tableData.checked) {
                    // eff = eff < element.efficiency ? element.efficiency : eff;
                    // sm = sm < element.smv ? element.smv : sm;
                    qt += element.takeQty || 0;
                  }
                });
                // setEfficiency(eff);
                // setSMV(sm);
                setQuantity(qt);
                setJobDetailsList((jobDetailsList) => [...jobDetailsList]);
              }
            }}
          />
        );
      },
    },
    { title: "Buy Date", field: "buyDate" },
    { title: "Shipment Date", field: "shipmentDate" },
    { title: "Material In House", field: "materialInHouseDate" },
    { title: "Unit Price", field: "unitPrice", type: "currency" },
    { title: "CM", field: "cm", type: "numeric" },
    { title: "PPM", field: "ppm", type: "numeric" },
    { title: "Projection Type", field: "projectionType" },
    { title: "Version No", field: "versionNo" },
  ];

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    return instance
      .post("SelectionOrders/GetDropDownHOBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSelectionBrand = (buyerId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOBrandByBuyerId/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const loadSelectionYear = (buyerId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOYearByBuyerId/${encodeURIComponent(
          buyerId
        )}`
      )
      .then((res) => {
        setYearOptions(res.data.res);
      });
  };

  const loadSelectionSeason = (buyerId, yearId) => {
    return instance
      .post(
        `SelectionOrders/GetDropDownHOSeasonByBuyerIdandYearId/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(yearId)}`
      )
      .then((res) => {
        setSeasonOptions(res.data.res);
      });
  };

  const loadSelectionZone = (seasonId) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var brandId = selectedBrand.value ? selectedBrand.value : 0;
    var yearId = selectedYear.value ? selectedYear.value : 0;
    return instance
      .post(
        `SelectionOrders/ho_get_zone_by_buyer_brand_year_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setZoneOptions(res.data.res);
      });
  };

  const loadSelectionStyle = (seasonId, zoneId, monthId) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var brandId = selectedBrand.value ? selectedBrand.value : 0;
    var yearId = selectedYear.value ? selectedYear.value : 0;

    return instance
      .post(
        `SelectionOrders/ho_get_style_by_buyer_brand_year_season_zone/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          zoneId
        )}/${encodeURIComponent(monthId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadSelectionModel = (styleName) => {
    var buyerId = selectedBuyer.value ? selectedBuyer.value : 0;
    var brandId = selectedBrand.value ? selectedBrand.value : 0;
    var yearId = selectedYear.value ? selectedYear.value : 0;
    var seasonId = selectedSeason.value ? selectedSeason.value : 0;
    var zoneId = selectedZone.value ? selectedZone.value : 0;
    return instance
      .post(
        `SelectionOrders/ho_get_model_by_buyer_brand_year_season_zone_style/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          zoneId
        )}/${encodeURIComponent(styleName)}`
      )
      .then((res) => setModelOptions(res.data.res));
  };

  const loadQtyAndCreateJobNo = (monthId, styleName, modalId) => {
    var buyerId = selectedBuyer.value || 0;
    var brandId = selectedBrand.value || 0;
    var yearId = selectedYear.value || 0;
    var seasonId = selectedSeason.value || 0;
    var zoneId = selectedZone.value || 0;
    setJobDetailsList([]);
    return instance
      .post(
        `SelectionOrders/get_qty_create_job_no/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          zoneId
        )}/${encodeURIComponent(styleName)}/${encodeURIComponent(
          modalId
        )}/${encodeURIComponent(monthId)}`
      )
      .then((res) => {
        var value = JSON.parse(res.data.res)?.[0];
        if (value) {
          setjobNo(value.jobNo);
          setJobDetailsList(value.detailsList);
        }
      });
  };

  const loadMonth = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    var brandId = selectedBrand.value || 0;
    var yearId = selectedYear.value || 0;
    instance
      .post(
        `SelectionOrders/ho_get_month_by_buyer_brand_year_season/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => setMonthOptions(res.data.res));
  };

  const CreatePPH = (mp, eff, smv) => {
    var pph =
      (parseInt(mp) * (parseInt(eff) / parseInt(100)) * parseInt(60)) /
      parseFloat(smv);
    return pph;
  };

  const handleSelectChange = (row) => {
    var eff = 0,
      sm = 0,
      qt = 0;
    jobDetailsList.forEach((element) => {
      if (element.tableData.checked == true) {
        eff = eff < element.efficiency ? element.efficiency : eff;
        sm = sm < element.smv ? element.smv : sm;
        qt += parseInt(element.takeQty || 0);
      } else {
        element.takeQty = "";
      }
    });
    setEfficiency(eff);
    setSMV(sm);
    setQuantity(Math.ceil(qt));
    setJobDetailsList((jobDetailsList) => [...jobDetailsList]);
  };

  const SubmitJob = async () => {
    setIsSubmitDisabled(true);
    if (
      (isByrDKT &&
        (!selectedBrand.value ||
          !selectedStyle.value ||
          !selectedModel.value)) ||
      (!isByrDKT && !selectedMonth.value) ||
      !selectedBuyer.value ||
      !selectedYear.value ||
      !selectedSeason.value ||
      !jobNo ||
      !manPower ||
      !machines ||
      !workhr ||
      !efficiency ||
      !smv ||
      manPower == 0 ||
      machines == 0 ||
      workhr == 0 ||
      efficiency == 0 ||
      smv == 0
    ) {
      toast.error("Enter Required Field !");
      setIsSubmitDisabled(false);
      return;
    } else if (
      !jobDetailsList.some((item) => item.tableData.checked) ||
      !quantity ||
      quantity === 0
    ) {
      toast.error("select List And Enter Quantity  !");
      setIsSubmitDisabled(false);
      return;
    }

    var detailsData = [];
    var ProjectionNo = "";
    jobDetailsList
      .filter((val) => val.tableData.checked)
      .map((val) => {
        ProjectionNo = ProjectionNo || val.ProjectionNo;
        detailsData.push({
          id: 0,
          projSelDetailsId: val.projSelDetailsId || null,
          brandId: val.brandId || null,
          brandName: val.brandName || null,
          zoneId: val.zoneId || null,
          zoneName: val.zoneName || null,
          model: val.model || null,
          styleName: val.styleName || null,
          gmtItem: val.gmtItem || null,
          smv: val.smv || null,
          efficiency: val.efficiency || null,
          takeQty: val.takeQty || null,
          buyDate: val.buyDate || null,
          shipmentDate: val.shipmentDate || null,
          materialInHouseDate: val.materialInHouseDate || null,
          unitPrice: val.unitPrice || null,
          cm: val.cm || null,
          ppm: val.ppm || null,
          projectionType: val.projectionType || null,
          versionNo: val.versionNo || null,
          active: 1,
        });
      });
    var masterJob = {
      id: 0,
      buyerId: selectedBuyer.value || null,
      brandId: selectedBrand.value || null,
      yearId: selectedYear.value || null,
      seasonId: selectedSeason.value || null,
      monthId: selectedMonth.value || null,
      zoneId: selectedZone.value || null,
      styleName: selectedStyle.label || null,
      model: selectedModel.value || null,
      jobNo: jobNo || null,
      projectionNo: ProjectionNo || null,
      manPower: manPower || null,
      machines: machines || null,
      workhr: workhr || null,
      efficiency: efficiency || null,
      smv: smv || null,
      quantity: quantity || null,
      pph: CreatePPH(manPower, efficiency, smv),
      learningCurve: 100,
      active: 1,
      detaildata: detailsData,
      ...globalValue,
    };

    if (detailsData.length > 0) {
      await instance
        .post(
          `SelectionOrders/Add_Update_Selection_Job`,
          JSON.stringify(masterJob)
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            if (parseInt(result) > 0) {
              toast.success("Successfully Saved !");
              resetForm();
            } else toast.error("Failed to Save !");
          }
        })
        .catch((error) => toast.error("Failed to Save !"));
    }
    setIsSubmitDisabled(false);
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setYearOptions([]);
    setSelectedYear({ label: "", value: "" });
    setSeasonOptions([]);
    setSelectedSeason({ label: "", value: "" });
    setMonthOptions([]);
    setSelectedMonth({ label: "", value: "" });
    setZoneOptions([]);
    setSelectedZone({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setModelOptions([]);
    setSelectedModel({ label: "", value: "" });
    setjobNo("");
    setManPower("");
    setMachines("");
    setWorkhr("");
    setEfficiency("");
    setSMV("");
    setQuantity("");
    setJobDetailsList([]);
    setIsSubmitDisabled(false);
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
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setMonthOptions([]);
                            setSelectedMonth({ label: "", value: "" });
                            setBrandOption([]);
                            setSelectedBrand({ label: "", value: "" });
                            //setYearOptions([]);
                            setSelectedYear({ label: "", value: "" });
                            setSeasonOptions([]);
                            setSelectedSeason({ label: "", value: "" });
                            setZoneOptions([]);
                            setSelectedZone({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setModelOptions([]);
                            setSelectedModel({ label: "", value: "" });
                            setjobNo("");

                            setManPower("");
                            setMachines("");
                            setWorkhr("");
                            setEfficiency("");
                            setSMV("");
                            setQuantity("");
                            setJobDetailsList([]);
                            loadSelectionYear(e.value);
                            if (parseInt(e.value) === 1) {
                              setIsByrDKT(true);
                              loadSelectionBrand(e.value);
                            } else {
                              setIsByrDKT(false);
                              loadSelectionBrand(e.value);
                              // loadBrand(e.value);
                            }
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
              <div className="form-group col-md-2">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label
                      className={`control-label ${
                        isByrDKT === null || isByrDKT !== true ? "" : "required"
                      }`}
                    >
                      Brand:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          isDisabled={isByrDKT === null ? true : false}
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            setMonthOptions([]);
                            setSelectedMonth({ label: "", value: "" });
                            // setYearOptions([]);
                            setSelectedYear({ label: "", value: "" });
                            setSeasonOptions([]);
                            setSelectedSeason({ label: "", value: "" });
                            setZoneOptions([]);
                            setSelectedZone({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setModelOptions([]);
                            setSelectedModel({ label: "", value: "" });
                            setjobNo("");
                            setQuantity("");
                            setSMV("");
                            setJobDetailsList([]);
                            // if (isByrDKT) {
                            //   loadSelectionYear(selectedBuyer.value);
                            // } else {
                            //   loadSelectionYear(selectedBuyer.value);
                            //   //loadYear();
                            // }
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                      name="brand"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Year :
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="Year"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={isByrDKT === null ? true : false}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={yearOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedYear({
                                label: e.label,
                                value: e.value,
                              });
                              setMonthOptions([]);
                              setSelectedMonth({ label: "", value: "" });
                              setSeasonOptions([]);
                              setSelectedSeason({ label: "", value: "" });
                              setZoneOptions([]);
                              setSelectedZone({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOptions([]);
                              setSelectedModel({ label: "", value: "" });
                              setjobNo("");

                              setQuantity("");
                              setSMV("");
                              setJobDetailsList([]);
                              if (isByrDKT) {
                                loadSelectionSeason(
                                  selectedBuyer.value,
                                  e.value
                                );
                              } else {
                                loadSelectionSeason(
                                  selectedBuyer.value,
                                  e.value
                                );
                                //loadSeason(selectedBrand.value);
                              }
                            }}
                            value={{
                              value: selectedYear.value,
                              label: selectedYear.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Season :
                    </label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={isByrDKT === null ? true : false}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={seasonOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setMonthOptions([]);
                              setSelectedMonth({ label: "", value: "" });
                              setZoneOptions([]);
                              setSelectedZone({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOptions([]);
                              setSelectedModel({ label: "", value: "" });
                              setjobNo("");

                              setQuantity("");
                              setSMV("");
                              setJobDetailsList([]);
                              if (isByrDKT) {
                                loadSelectionStyle(e.value, 0, 0);
                                loadSelectionZone(e.value);
                              } else {
                                loadMonth(e.value);
                              }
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label
                      className={`col-md-4 control-label ${
                        isByrDKT === null || isByrDKT === true ? "" : "required"
                      }`}
                    >
                      Month:
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="Month"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={
                              isByrDKT === null || isByrDKT === true
                                ? true
                                : false
                            }
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={monthOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedMonth({
                                label: e.label,
                                value: e.value,
                              });
                              setZoneOptions([]);
                              setSelectedZone({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOptions([]);
                              setSelectedModel({ label: "", value: "" });
                              setjobNo("");

                              setQuantity("");
                              setSMV("");
                              setJobDetailsList([]);
                              loadSelectionStyle(
                                selectedSeason.value,
                                0,
                                e.value
                              );
                              // loadQtyAndCreateJobNo(e.value, "0", "0");
                            }}
                            value={{
                              label: selectedMonth.label,
                              value: selectedMonth.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    {/* <label className={`col-md-4 control-label ${isByrDKT ? 'required' : ''}`}> */}
                    <label className={`col-md-4 control-label`}>Zone:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="zone"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isDisabled={
                              isByrDKT === null || isByrDKT === false
                                ? true
                                : false
                            }
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={zoneOptions}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedZone({
                                label: e.label,
                                value: e.value,
                              });
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setModelOptions([]);
                              setSelectedModel({ label: "", value: "" });
                              setjobNo("");

                              setQuantity("");
                              setSMV("");
                              setJobDetailsList([]);
                              loadSelectionStyle(
                                selectedSeason.value,
                                e.value,
                                0
                              );
                            }}
                            value={{
                              label: selectedZone.label,
                              value: selectedZone.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label
                      // className={`col-md-4 control-label ${
                      //   isByrDKT === null || isByrDKT === false
                      //     ? ""
                      //     : "required"
                      // }`}
                      className={`col-md-4 control-label required`}
                    >
                      Style:
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            // isDisabled={
                            //   isByrDKT === null || isByrDKT === false
                            //     ? true
                            //     : false
                            // }
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                              setModelOptions([]);
                              setSelectedModel({ label: "", value: "" });
                              setjobNo("");

                              setQuantity("");
                              setSMV("");
                              setJobDetailsList([]);
                              if (isByrDKT) {
                                loadSelectionModel(e.label);
                              } else {
                                loadQtyAndCreateJobNo(
                                  selectedMonth.value,
                                  e.label,
                                  "0"
                                );
                              }
                            }}
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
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
                    <label
                      className={`control-label ${isByrDKT ? "required" : ""}`}
                    >
                      Model:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="itemId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          isDisabled={
                            isByrDKT === null || isByrDKT === false
                              ? true
                              : false
                          }
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={modelOptions}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedModel({
                              label: e.label,
                              value: e.value,
                            });
                            setjobNo("");

                            setSMV("");
                            setQuantity("");
                            setJobDetailsList([]);
                            loadQtyAndCreateJobNo(
                              "0",
                              selectedStyle.label,
                              e.value
                            );
                          }}
                          value={{
                            label: selectedModel.label,
                            value: selectedModel.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
                {jobNo ? (
                  <div
                    className="bg-warning col-md-10"
                    style={{ color: "black", fontWeight: "bold", fontSize: 12 }}
                  >
                    {"Available QTY : " + availableQTY}
                    <br />
                    {"Max Efficiency : " + availableEfficiency + " %"}
                    <br /> {"Max SMV : " + availableSMV}
                  </div>
                ) : (
                  ""
                )}
              </div> */}
            </div>

            <div
              className="form-row"
              style={{
                backgroundColor: "rgb(95 184 193 / 50%)",
                paddingTop: "10px",
                paddingBottom: "0px",
              }}
            >
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      Job No:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled
                        type="text"
                        style={inputStyle}
                        name="jobNo"
                        value={jobNo}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className={`col-md-4 control-label required`}>
                      MP:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="manPower"
                        min="0"
                        step="0.01"
                        value={manPower}
                        onChange={(e) => {
                          setManPower(parseFloat(e.target.value));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className={`col-md-4 control-label required`}>
                      Machines:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="machines"
                        min="0"
                        step="0.01"
                        value={machines}
                        onChange={(e) => {
                          setMachines(parseInt(e.target.value));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className={`col-md-4 control-label required`}>
                      Work.Hr:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="workhr"
                        min="0"
                        step="0.01"
                        value={workhr}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setWorkhr(parseFloat(e.target.value));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className={`col-md-4 control-label required`}>
                      efficiency %:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="efficiency"
                        min="0"
                        step="0.01"
                        value={efficiency}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setEfficiency(parseFloat(e.target.value));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label required">
                      SMV:
                    </label>
                    <div className="col-md-8">
                      <input
                        disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="smv"
                        min="0"
                        step="0.01"
                        value={smv}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          var val = e.target.value;
                          // if (isByrDKT) {
                          //   if (availableSMV >= val) setSMV(parseFloat(val));
                          //   else toast.error("Total SMV Can't Exceed Available Qty !")
                          // } else setSMV(parseFloat(val));
                          setSMV(parseFloat(val));
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group col-md-2">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className={`col-md-4 control-label required`}>
                      Total Qty:
                    </label>
                    <div className="col-md-8">
                      <input
                        //disabled={jobNo ? false : true}
                        type="number"
                        style={inputStyle}
                        name="quantity"
                        value={quantity}
                        // ref={register({ required: true })}
                        // onChange={(e) => {
                        //   var val = e.target.value;
                        //   if (isByrDKT) {
                        //     if (availableQTY >= val) setQuantity(parseInt(val));
                        //     else
                        //       toast.error(
                        //         "Total Qty Can't Exceed Available Qty !"
                        //       );
                        //   } else setQuantity(parseInt(val));
                        // }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row col-md-10 mt-2 mb-0">
                <div className="form-group col-md-12 mb-0">
                  <div className="pull-right mb-0">
                    <button className="btn btn-danger mb-0" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                    <button className="btn btn-info mb-0" onClick={backToList}>
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {jobDetailsList.length > 0 && (
        <div>
          <MaterialTable
            title="Po List"
            onSelectionChange={handleSelectChange}
            columns={columns}
            data={jobDetailsList}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              overflowX: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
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
              maxBodyHeight: "400px",
              overflowY: "inherit",
              overflowX: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
          />
          <div className="pull-right">
            <button
              disabled={isSubmitDisabled}
              className="btn btn-primary"
              onClick={SubmitJob}
            >
              <i className="fa fa-file"> </i> Submit
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default SelectionJobCreate;
