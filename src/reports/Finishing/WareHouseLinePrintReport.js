import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";

function WareHouseLinePrintReport() {
  const [company, setCompany] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [lineValue, setLineValue] = useState(null);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
  });

  const [companyFindOption, setCompanyFindOption] = useState([]);
  const [selectedFindCompany, setSelectedFindCompany] = useState({
    label: "",
    value: "",
  });

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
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
    // loadCompanyOptions();
    // loadLine();

    loadCompany();
    loadWarehouseLine();
  }, []);

  // const loadCompanyOptions = () => {
  //   return instance
  //     .post("PolyPackCommon/get_ppc_company_poly_rpt")
  //     .then((res) => setCompany(res.data.res));
  // };

  // const loadLine = () => {
  //   debugger;
  //   return instance
  //     .post("Common/get_daily_issue_linewise_line")
  //     .then((res) => setLineValue(res.data.res));
  // };

  const loadCompany = () => {
    return instance.post(`WarehouseStockReceived/get_warehouse/${
      encodeURIComponent('0')}`).then((res) => {
      setCompanyFindOption(res.data.res);
    });
  };
  const loadWarehouseLine = (companyId) => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyId)}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSelectedFindCompany({ value: "", label: "  " });
    setSelectedWarehouseLine({ value: "", label: "  " });
  };

  const handleViews = () => {
    // const companyId = selectedCompany.value ? selectedCompany.value : 0;
    // const lineId = selectedLine.value ? selectedLine.value : 0;
    const companyId = selectedFindCompany.value ? selectedFindCompany.value : 0;
    const lineId = selectedWarehouseLine.value
      ? selectedWarehouseLine.value
      : 0;

    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "Finishing/WarehouseLinePrint/WarehouseLinePrint.aspx?";
    src =
      src +
      "tkcnfrce=" +
      Token +
      "&companyId=" +
      companyId +
      "&lineId=" +
      lineId;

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
              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              // setFloorItemOption([]);
                              // setSelectedFloorId({
                              //   label: "",
                              //   value: "",
                              // });
                              // loadFloorId(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Line:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          classNamePrefix="select"
                          cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          // getOptionLabel={(e) => e.label}
                          // getOptionValue={(e) => e.value}
                          options={lineValue ? lineValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedLine({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedLine.label,
                            value: selectedLine.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div> */}

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Warehouse:</label>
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
                          options={companyFindOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedFindCompany({
                              label: e.label,
                              value: e.value,
                            });
                            // setData([]);
                            // setChallanData([]);
                            // setIsSubmitDisabled(false);
                            loadWarehouseLine(e.value);
                          }}
                          value={{
                            value: selectedFindCompany.value,
                            label: selectedFindCompany.label,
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
                    <label className="col-md-4 control-label">W.H Line:</label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                backgroundColor: "white",
                                color: "black",
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={warehouseLine ? warehouseLine : []}
                            onChange={(val) => {
                              debugger;
                              onChange(
                                (val.value, val.label),
                                setSelectedWarehouseLine({
                                  label: val.label,
                                  value: val.value,
                                })
                                // getLineCapacity(
                                //   selectedFindCompany.value,
                                //   val.value
                                // )
                              );
                            }}
                            value={{
                              label: selectedWarehouseLine.label,
                              value: selectedWarehouseLine.value,
                            }}
                            //isDisabled
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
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

              {/* <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Company :</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={company}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });

                              setFloorItemOption([]);
                              setSelectedFloorId({
                                label: "",
                                value: "",
                              });
                              loadFloorId(e.value);
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div> */}
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Floor:</label>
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
                            // handleChangeBuyer(e.value);
                            // getGridList(0, 0, 0, 0, e.value);
                            // setSizeOption(null);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                            // setBuyerOption();
                            // setSelectedBuyer({ label: "", value: "" });
                            // setSeason([]);
                            // setSelectedSeason({ label: "", value: "" });
                            // setStyleOption([]);
                            // setSelectedStyle({ label: "", value: "" });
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
              </div> */}
            </div>
            {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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
                              setSelectedStyle({ value: "", label: "  " });
                              handleChangeSeason(e.value);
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
                    <label className="col-md-4  control-label">Style :</label>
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
                              setSelectedPo({ value: "", label: "" });
                              //handleChangeStyle(e.value);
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
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default WareHouseLinePrintReport;
