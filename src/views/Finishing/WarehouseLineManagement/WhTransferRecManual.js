import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import ReportBaseURL from "src/axios/ReportUrl";
import GlobalValue from "src/GlobalValue";

function WhTransferRecManual() {
  const globalValue = useContext(GlobalValue);
  const [fromdates, setFromDates] = useState(null);
  const [todates, setToDates] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [data, setData] = useState([]);
  const [detailsData, setDetailsData] = useState([]);
  const [selectedFromWh, setSelectedFromWh] = useState({
    label: "",
    value: "",
  });
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [receivedWhOption, setReceivedWhOption] = useState([]);
  const [selectedReceivedWh, setSelectedReceivedWh] = useState({
    label: "",
    value: "",
  });
  const [receivedWhLineOption, setReceivedWhLineOption] = useState([]);
  const [selectedReceivedWhLine, setSelectedReceivedWhLine] = useState({
    label: "",
    value: "",
  });
  const [lineOption, setLineOption] = useState([]);
  const [selectedLine, setSelectedLine] = useState({
    label: "",
    value: "",
    code: "",
    quantity: "",
    usedquantity: "",
    availablequantity: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState([]);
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
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    // loadCompany();
    loadBuyer();
    loadRecWh();
  }, []);

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadRecWh = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${
        encodeURIComponent('0')}`)
      .then((res) => {
        setReceivedWhOption(res.data.res);
      });
  };

  const loadWarehouseLine = async (companyId) => {
    debugger;
    await instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyId)}`)
      .then((res) => {
        debugger;
        setReceivedWhLineOption(res.data.res);
      });
  };

  const getDate = () => {
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDates(today);
    setToDates(today);
  };

  const loadLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    instance
      .post(`WarehouseStockReceived/get_wh_line_capacity/${
        encodeURIComponent(companyId)}`)
      .then((res) => {
        let vArray = res.data.res;
        setLineOption(res.data.res);

        vArray.map((e) => {
          if (e.value == 161) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
          } else if (e.value == 164) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
          }
        });
      });
  };

  const loadBuyer = () => {
    return instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => {
        console.log("Buyer", res.data.res);
        setBuyerOption(res.data.res);
      });
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(`CustomInformation/GetFinWarehouseSeasonByBuyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownStyleBySeason/${param1}/${param2}/${param3}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownPo/${param1}/${param2}/${param3}/${param4}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const getReceivedPendingData = () => {
    debugger;
    var FromDate = fromdates;
    var ToDate = todates;
    var FromWhId = selectedFromWh.value ? selectedFromWh.value : "0";
    var ReceivedWhId = selectedReceivedWh.value;
    var Buyer = selectedBuyer.value ? selectedBuyer.value : "0";
    var Season = selectedSeason.value ? selectedSeason.value : "0";
    var Style = selectedStyle.label ? selectedStyle.label : "0";
    var Po = selectedPo.label ? selectedPo.label : "0";

    if (FromDate && ToDate && ReceivedWhId) {
      instance
        .post(
          `WarehouseStockReceived/get_line_transfer_received_manual/${FromDate}/${ToDate}/${FromWhId}/${ReceivedWhId}/${Buyer}/${Season}/${Style}/${Po}`
        )
        .then((res) => {
          var Result = JSON.parse(res.data.res);

          debugger;
          if (Result == null) {
            toast.error(`Data not found!!!`);
            setData([]);
            setDetailsData([]);
          } else {
            setData([...Result]);
          }
        });
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  var columns = [
    {
      title: "From Wh",
      field: "FromWhName",
    },
    {
      title: "Code",
      field: "ScanCode",
    },
    {
      title: "COMPANY",
      field: "Company",
    },
    // {
    //   title: "WH Line",
    //   field: "LineName",
    // },
    // {
    //   title: "Stack",
    //   field: "Stack",
    // },
    {
      title: "Carton Qty",
      field: "Carton",
    },
    {
      title: "CBM",
      field: "CBM",
    },
    // {
    //   title: "BUYER",
    //   field: "Buyer",
    // },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "PO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
  ];

  const resetForm = (e) => {
    setFromDates("");
    setToDates("");
    // setReceivedWhOption([]);
    setSelectedFromWh({
      label: "",
      value: "",
    });
    setSelectedReceivedWh({
      label: "",
      value: "",
    });
    setReceivedWhLineOption([]);
    setSelectedReceivedWhLine({
      label: "",
      value: "",
    });
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({
      label: "",
      value: "",
    });
    setStyleOption([]);
    setSelectedStyle({
      label: "",
      value: "",
    });
    setPoOption([]);
    setSelectedPo({
      label: "",
      value: "",
    });
    setData([]);
    setDetailsData([]);
    setIsSubmitDisabled(false);
  };

  const handleSelectChange = (row) => {
    setDetailsData([...row]);
  };

  const postAllData = () => {
    debugger;
    var FromDate = fromdates;
    var ToDate = todates;
    var ReceivedWhId = selectedReceivedWh.value;
    var ReceivedWhLineId = selectedLine.value;

    var DetailArray = [];
    var DetailArray = [];

    if (FromDate && ToDate && ReceivedWhId && ReceivedWhLineId) {
      if (data.length > 0 && detailsData.length > 0) {
        data.forEach((da) => {
          if (da.tableData.checked == true) {
            DetailArray.push({
              id: da.Id,
              receivedwhid: selectedReceivedWh.value,
              receivedwhlineid: parseInt(selectedLine.value),
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          }
        });

        const masterData = {};
        masterData.id = 0;
        masterData.detailReceived = DetailArray;

        var responseCount = 0;
        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "WarehouseStockReceived/Fin_Wh_Line_Management_rec_manual",
            JSON.stringify(master)
          )
          .then((res) => {
            debugger;
            var response = res.data.res;

            if (parseInt(response) > 0) {
              toast.success("Successfully Received...");
              resetForm();
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not received!!!`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Details data not found!!!`);
      }
    } else {
      setIsSubmitDisabled(false);
      toast.error(`Please Enter All Required Fields!!!`);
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
                      // value={fromdate}
                      onChange={(e) => {
                        setFromDates(e.target.value);

                        setData([]);
                        setDetailsData([]);
                        setIsSubmitDisabled(false);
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
                      // value={fromdate}
                      onChange={(e) => {
                        setToDates(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">From WH:</label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                backgroundColor: "white",
                                color: "black",
                              }),
                            }}
                            options={receivedWhOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedFromWh({
                                label: e.label,
                                value: e.value,
                              });

                              setData([]);
                              setDetailsData([]);
                              setIsSubmitDisabled(false);
                            }}
                            value={{
                              value: selectedFromWh.value,
                              label: selectedFromWh.label,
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
                      Received WH:
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="company"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                backgroundColor: "white",
                                color: "black",
                              }),
                            }}
                            options={receivedWhOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedReceivedWh({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedReceivedWhLine({
                                label: "",
                                value: "",
                              });
                              loadLineCapacity(e.value);

                              setData([]);
                              setDetailsData([]);
                              setIsSubmitDisabled(false);
                            }}
                            value={{
                              value: selectedReceivedWh.value,
                              label: selectedReceivedWh.label,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3">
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
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                            loadLineCapacity(e.value);
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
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
                    <label className="control-label required">Line:</label>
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
                          options={lineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedLine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              quantity: e.quantity,
                              usedquantity: e.usedquantity,
                              availablequantity: e.availablequantity,
                            });
                          }}
                          value={{
                            value: selectedLine.value,
                            label: selectedLine.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div> */}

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
                            setSeasonOption([]);
                            setSelectedSeason({
                              label: "",
                              value: "",
                            });
                            setStyleOption([]);
                            setSelectedStyle({
                              label: "",
                              value: "",
                            });
                            setPoOption([]);
                            setSelectedPo({
                              label: "",
                              value: "",
                            });
                            setData([]);
                            setDetailsData([]);
                            setIsSubmitDisabled(false);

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
                    <label className="col-md-4  control-label">Season :</label>
                    <div className="col-md-7 ">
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

                              setStyleOption([]);
                              setSelectedStyle({
                                label: "",
                                value: "",
                              });
                              setPoOption([]);
                              setSelectedPo({
                                label: "",
                                value: "",
                              });
                              setData([]);
                              setDetailsData([]);
                              setIsSubmitDisabled(false);

                              loadStyle(selectedBuyer.value, e.value, 0);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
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
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setPoOption([]),
                              setSelectedPo({
                                label: "",
                                value: "",
                              }),
                              setData([]),
                              setDetailsData([]),
                              setIsSubmitDisabled(false),

                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadStyle(
                                selectedBuyer.value,
                                selectedSeason.value,
                                e
                              );
                            }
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">PO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="po"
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),

                              setData([]),
                              setDetailsData([]),
                              setIsSubmitDisabled(false)
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                selectedStyle.value,
                                e
                              );
                            }
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              {data.length > 0 ? (
                <>
                  <div
                    className="form-group col-md-3"
                    style={{
                      backgroundColor: "#4EE2EC",
                      // borderRadius: "4px",
                      paddingTop: "8px",
                    }}
                  >
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Rec WH Line:
                        </label>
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
                                options={lineOption}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedLine({
                                    label: e.label,
                                    value: e.value,
                                    code: e.code,
                                    quantity: e.quantity,
                                    usedquantity: e.usedquantity,
                                    availablequantity: e.availablequantity,
                                  });
                                }}
                                value={{
                                  value: selectedLine.value,
                                  label: selectedLine.label,
                                }}
                              />
                            )}
                            name="buyer"
                            control={control}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  {selectedLine.value && (
                    <div
                      className="form-group col-md-3"
                      style={{
                        backgroundColor: "#4EE2EC",
                        // borderRadius: "4px",
                        padding: "8px 0px 0px 10px",
                        color: "black",
                      }}
                    >
                      <div className="row">
                        <div className="col-lg-6 ">
                          <label className="control-label">
                            Capacity: {selectedLine.quantity}
                          </label>
                        </div>
                        <div className="col-lg-6 ">
                          <label className="control-label">
                            Used Capacity: {selectedLine.usedquantity}
                          </label>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-12">
                          <label className="control-label">
                            Available Capacity: {selectedLine.availablequantity}
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="form-group col-md-9"></div>
              )}

              <div className="form-group col-md-6">
                <div className="row">
                  <div className="form-group col-md-12 justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "2.5em" }}
                    >
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-primary"
                        onClick={() => getReceivedPendingData()}
                      >
                        <i className="fa fa-search"> </i> Find
                      </button>
                      <button
                        style={{ borderRadius: "4px" }}
                        className="btn btn-danger"
                        onClick={resetForm}
                      >
                        <i className="fa fa-repeat"> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {data.length > 0 && (
                <>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        title=""
                        onSelectionChange={handleSelectChange}
                        columns={columns}
                        data={data}
                        icons={tableIcons}
                        style={{
                          // whiteSpace: "pre",
                          overflowY: "auto",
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
                            // <--- ADD THIS AND IT WILL WORK
                            height: 10,
                            width: 10,
                            fontSize: "12px",
                            overflow: "hidden",
                            textAlign: "center",
                            position: "sticky",
                            paddingTop: "3px",
                            paddingBottom: "3px",
                            textTransform: "uppercase",
                          },
                          cellStyle: {
                            backgroundColor: "white",
                            color: "black",
                            height: "12px",
                            padding: "1px",
                            textAlign: "center",
                          },
                          rowStyle: {
                            fontSize: "12px",
                            border: "none",
                            height: "10px",
                            padding: "1px",
                          },
                          width: "600px",
                          maxBodyHeight: "550px",
                          minBodyHeight: "300px",
                          overflowY: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                        }}
                        // editable={{
                        //   onRowDelete: (deleteData) =>
                        //     new Promise((resolve, reject) => {
                        //       setTimeout(() => {
                        //         handleRowDelete(deleteData, resolve);
                        //         resolve();
                        //       }, 700);
                        //     }),
                        // }}
                      />
                    </Grid>
                  </Grid>
                  <div className="form-group col-md-12">
                    <div className="form-row justify-content-end">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          className="btn btn-primary"
                          style={{ borderRadius: "5px" }}
                          onClick={(e) => {
                            setIsSubmitDisabled(true);
                            postAllData();
                          }}
                          disabled={isSubmitDisabled}
                        >
                          Received
                          <i
                            className="fas fa-receipt"
                            style={{ fontSize: "12px" }}
                          ></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default WhTransferRecManual;
