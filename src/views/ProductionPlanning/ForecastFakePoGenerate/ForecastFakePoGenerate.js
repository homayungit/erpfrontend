import React, { useEffect, useState, useContext } from "react";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";

function ForecastFakePoGenerate() {
  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [yearOption, setYearOption] = useState();
  const [selectedYear, setSelectedYear] = useState({
    label: "",
    value: "",
  });
  const [StyleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [ModelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState({
    label: "",
    value: "",
  });
  const [WeekOption, setWeekOption] = useState();
  const [selectedFromWeek, setSelectedFromWeek] = useState({
    label: "",
    value: "",
  });
  const [selectedToWeek, setSelectedToWeek] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [benificiaryOptions, setBenificiaryOptions] = useState([]);
  const [selectedBenificiary, setSelectedBenificiary] = useState({
    label: "",
    value: "",
  });
  const [assignToOptions, setAssignToOptions] = useState([]);
  const [selectedAssignTo, setSelectedAssignTo] = useState({
    label: "",
    value: "",
  });
  const [destinationPlacesOption, setDestinationPlacesOption] = useState([]);
  const [selectedDestinationPlaces, setSelectedDestinationPlaces] = useState({
    label: "",
    value: "",
  });
  const [selectedDeliveryPlaces, setSelectedDeliveryPlaces] = useState({
    label: "",
    value: "",
  });

  const [forcastDataList, setForcastDataList] = useState([]);
  const [selectedForcastList, setSelectedForcastListt] = useState([]);
  const [poNo, setPoNo] = useState("");
  const [shipDate, setShipDate] = useState("");

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { control, register } = useForm({
    mode: "onTouched",
    resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
  });

  useEffect(() => {
    loadBuyerOptions();
    loadBenificiary();
    loadAssignTo();
    loadDestinationPlaceOptions();
  }, []);

  const loadBuyerOptions = () => {
    instance.post("SelectionOrders/GetDropDownHOBuyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const loadYear = (buyerId) => {
    instance
      .post(`SelectionOrders/GetDropDownHOYearForForecastByBuyerId/${buyerId}`)
      .then((res) => {
        setYearOption(res.data.res);
      });
  };
  const loadSeasonOption = async (yearId) => {
    var buyerId = selectedBuyer.value || 0;
    instance
      .post(
        `SelectionOrders/GetDropDownHOSeasonForForecastByBuyerIdYearId/${buyerId}/${yearId}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };
  const loadStyle = (seasonId) => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    instance
      .post(
        `SelectionOrders/ho_get_style_for_forecast_by_buyerId_yearId/${buyerId}/${yearId}/${seasonId}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };
  const loadModel = (styleId) => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    var seasonId = selectedSeason.value || 0;
    instance
      .post(
        `SelectionOrders/ho_get_Model_for_forecast_by_buyerId_yearId_styleId/${buyerId}/${yearId}/${seasonId}/${styleId}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };
  const loadWeek = (model) => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    var seasonId = selectedSeason.value || 0;
    var styleId = selectedStyle.value || 0;
    instance
      .post(
        `SelectionOrders/ho_get_week_for_forecast_by_buyerId_yearId_styleId_model/${buyerId}/${yearId}/${seasonId}/${styleId}/${encodeURIComponent(
          model
        )}`
      )
      .then((res) => {
        setWeekOption(res.data.res);
      });
  };

  const loadBenificiary = () => {
    return instance
      .post("Common/GetDropDownBenificiaryCompany")
      .then((res) => setBenificiaryOptions(res.data.res));
  };
  const loadAssignTo = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setAssignToOptions(res.data.res));
  };
  const loadDestinationPlaceOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationPlace")
      .then((res) => setDestinationPlacesOption(res.data.res));
  };
  // const handleSelectChange = (row) => {
  //   var v = row;
  //   debugger;
  //   setSelectedForcastListt();
  // };
  const FindForeCastData = () => {
    var buyerId = selectedBuyer.value || 0;
    var yearId = selectedYear.value || 0;
    var seasonId = selectedSeason.value || 0;
    var styleId = selectedStyle.value || 0;
    var model = selectedModel.value || 0;
    var fromWeek = selectedFromWeek.value || 0;
    var toWeek = selectedToWeek.value || 0;
    if (!(buyerId && yearId && styleId && model && fromWeek && toWeek)) {
      toast.error("Fill All Required Fields !");
      return;
    }
    var po = "0";
    //   "wk-" + fromWeek + "-" + selectedStyle.label + "-" + selectedModel.value;

    return instance
      .post(
        `SelectionOrders/get_forecast_list_for_fake_po_generate/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(yearId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}/${encodeURIComponent(
          model
        )}/${encodeURIComponent(fromWeek)}/${encodeURIComponent(
          toWeek
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        ResetDetails();
        if (res.data.res === "PO Allready Exists !") {
          toast.error(res.data.res);
          return;
        }
        var val = JSON.parse(res.data.res);
        if (val) {
          // setPoNo(po);
          setForcastDataList(val);
        } else {
          toast.error("No Data Found !");
        }
      });
  };

  const SaveAllData = async () => {
    if (
      !(
        selectedSeason.label &&
        selectedBenificiary.label &&
        selectedAssignTo.label &&
        selectedDestinationPlaces.label &&
        selectedDeliveryPlaces.label &&
        shipDate &&
        forcastDataList.length > 0
      )
    ) {
      toast.error("Fill All Required Fields !");
      return;
    }
    // else if (forcastDataList.some((val) => val.sizeId === 0)) {
    //   toast.error("Size Missing In Style Management !");
    //   return;
    // }

    var masterData = {
      buyerId: parseInt(selectedBuyer.value),
      buyerName: selectedBuyer.label,
      yearId: parseInt(selectedYear.value),
      yearName: selectedYear.label,
      styleId: parseInt(selectedStyle.value),
      styleName: selectedStyle.label,
      modelCode: selectedModel.value,
      model: selectedModel.label,
      week: selectedFromWeek.label,
      seasonId: parseInt(selectedSeason.value),
      seasonName: selectedSeason.label,
      beneficiaryId: parseInt(selectedBenificiary.value),
      beneficiaryName: selectedBenificiary.label,
      assignToId: parseInt(selectedAssignTo.value),
      assignToName: selectedAssignTo.label,
      destinationPlaceId: selectedDestinationPlaces.value,
      destinationPlace: selectedDestinationPlaces.label,
      deliveryPlaceId: selectedDeliveryPlaces.value,
      deliveryPlace: selectedDeliveryPlaces.label,
      shipdate: shipDate,
      ...globalValue,
      forcastDataList: forcastDataList,
    };
    await instance
      .post("SelectionOrders/CreateForecastFakePO", masterData)
      .then((res) => {
        if (parseInt(res.data.res) > 0) {
          toast.success("Successfully Saved !");
          ResetAll();
        }
      });
  };

  const ResetAll = () => {
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setYearOption([]);
    setSelectedYear({
      label: "",
      value: "",
    });
    setStyleOption([]);
    setSelectedStyle({
      label: "",
      value: "",
    });
    setModelOption([]);
    setSelectedModel({
      label: "",
      value: "",
    });
    setWeekOption([]);
    setSelectedFromWeek({
      label: "",
      value: "",
    });
    setSelectedToWeek({
      label: "",
      value: "",
    });
    setSeasonOption([]);
    setSelectedSeason({
      label: "",
      value: "",
    });
    setSelectedBenificiary({
      label: "",
      value: "",
    });
    setSelectedAssignTo({
      label: "",
      value: "",
    });

    setSelectedDestinationPlaces({
      label: "",
      value: "",
    });

    setSelectedDeliveryPlaces({
      label: "",
      value: "",
    });
    setForcastDataList([]);
    setPoNo("");
    setShipDate("");
  };
  const ResetDetails = () => {
    setForcastDataList([]);
    setSelectedBenificiary({
      label: "",
      value: "",
    });
    setSelectedAssignTo({
      label: "",
      value: "",
    });

    setSelectedDestinationPlaces({
      label: "",
      value: "",
    });

    setSelectedDeliveryPlaces({
      label: "",
      value: "",
    });
    setPoNo("");
    setShipDate("");
  };
  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "80px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    { title: "Po", field: "po" },
    { title: "Weeks", field: "weeks" },
    { title: "Model Code", field: "modelcode" },
    { title: "Model", field: "model" },
    { title: "Item No", field: "itemnong" },
    // { title: "Size Code", field: "sizecode" },
    { title: "Size", field: "size" },
    { title: "Total Qty", field: "totalqty" },
    // { title: "Taken Qty", field: "takenqty" },
    // { title: "Available Qty", field: "availableqty" },
    // {
    //   title: "Take Qty",
    //   field: "takeQty",
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         type="number"
    //         style={inputStyle}
    //         value={props.takeQty}
    //         min="0"
    //         step="1"
    //         max="100"
    //         onChange={(e) => {
    //           //!props.tableData.checked
    //           //parseInt(e.target.value)
    //           setForcastDataList(forcastDataList.map(val=>val))
    //         }}
    //       />
    //     );
    //   },
    // },
  ];

  return (
    <>
      <ToastLoad />
      <div className="card-body pt-0">
        <div className="form-row d-flex">
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Buyer :
              </label>
              <div className="col-sm-8 ">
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
                      onChange={(val) => {
                        setSelectedBuyer({
                          label: val.label,
                          value: val.value,
                        });

                        setSelectedYear({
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
                        setModelOption([]);
                        setSelectedModel({
                          label: "",
                          value: "",
                        });
                        setWeekOption([]);
                        setSelectedFromWeek({
                          label: "",
                          value: "",
                        });
                        setSelectedToWeek({
                          label: "",
                          value: "",
                        });
                        ResetDetails();
                        loadYear(val.value);
                      }}
                      value={{
                        label: selectedBuyer.label,
                        value: selectedBuyer.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">Year:</label>
              <div className="col-sm-8 ">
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
                      onChange={(val) => {
                        setSelectedYear({
                          label: val.label,
                          value: val.value,
                        });

                        setSelectedSeason({
                          label: "",
                          value: "",
                        });
                        setStyleOption([]);
                        setSelectedStyle({
                          label: "",
                          value: "",
                        });
                        setModelOption([]);
                        setSelectedModel({
                          label: "",
                          value: "",
                        });
                        setWeekOption([]);
                        setSelectedFromWeek({
                          label: "",
                          value: "",
                        });
                        setSelectedToWeek({
                          label: "",
                          value: "",
                        });
                        ResetDetails();
                        loadSeasonOption(val.value);
                      }}
                      value={{
                        label: selectedYear.label,
                        value: selectedYear.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Season:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  name="Season"
                  control={control}
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={seasonOption}
                      onChange={(val) => {
                        setSelectedSeason({
                          label: val.label,
                          value: val.value,
                        });
                        setSelectedStyle({
                          label: "",
                          value: "",
                        });
                        setModelOption([]);
                        setSelectedModel({
                          label: "",
                          value: "",
                        });
                        setWeekOption([]);
                        setSelectedFromWeek({
                          label: "",
                          value: "",
                        });
                        setSelectedToWeek({
                          label: "",
                          value: "",
                        });
                        ResetDetails();
                        loadStyle(val.value);
                      }}
                      value={{
                        label: selectedSeason.label,
                        value: selectedSeason.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">Style:</label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={StyleOption}
                      onChange={(val) => {
                        setSelectedStyle({
                          label: val.label,
                          value: val.value,
                        });
                        setSelectedModel({
                          label: "",
                          value: "",
                        });
                        setWeekOption([]);
                        setSelectedFromWeek({
                          label: "",
                          value: "",
                        });
                        setSelectedToWeek({
                          label: "",
                          value: "",
                        });
                        ResetDetails();
                        loadModel(val.value);
                      }}
                      value={{
                        label: selectedStyle.label,
                        value: selectedStyle.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Model Code:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={ModelOption}
                      onChange={(val) => {
                        setSelectedModel({
                          label: val.label,
                          value: val.value,
                        });
                        setSelectedFromWeek({
                          label: "",
                          value: "",
                        });
                        setSelectedToWeek({
                          label: "",
                          value: "",
                        });
                        ResetDetails();
                        loadWeek(val.value);
                      }}
                      value={{
                        label: selectedModel.label,
                        value: selectedModel.value,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-md-4  control-label required">
                Week Range:
              </label>
              <div className="col-md-8 row mr-0 pr-0">
                <div className="col-md-6 mr-0 pr-0">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={WeekOption}
                        onChange={(val) => {
                          setSelectedFromWeek({
                            label: val.label,
                            value: val.value,
                          });
                          setSelectedToWeek({
                            label: "",
                            value: "",
                          });
                          ResetDetails();
                        }}
                        value={{
                          label: selectedFromWeek.label,
                          value: selectedFromWeek.value,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                    defaultValue={null}
                  />
                </div>
                <div className="col-md-6 mr-0 pr-0">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        isDisabled={!selectedFromWeek.label}
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={WeekOption}
                        onChange={(val) => {
                          if (
                            parseInt(selectedFromWeek.label) <=
                            parseInt(val.label)
                          ) {
                            setSelectedToWeek({
                              label: val.label,
                              value: val.value,
                            });
                            ResetDetails();
                          } else {
                            toast.error("To Date Can not be Smaller !");
                            setSelectedToWeek({
                              label: "",
                              value: "",
                            });
                          }
                        }}
                        value={{
                          label: selectedToWeek.label,
                          value: selectedToWeek.value,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                    defaultValue={null}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 text-right">
            <button
              type="button"
              className="btn btn-primary rounded"
              onClick={() => FindForeCastData()}
            >
              <i className="fa fa-search fa-md"> </i> Find
            </button>
            <button
              type="button"
              className="btn btn-danger rounded"
              onClick={() => ResetAll()}
            >
              <i className="fa fa-repeat fa-md"> </i> Reset
            </button>
          </div>
        </div>
      </div>
      <div className="card-body pt-4">
        <div className="form-row d-flex">
          {/* <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                PO NO./Order No.:
              </label>
              <div className="col-sm-8 ">
                <input
                  disabled
                  type="text"
                  style={inputStyle}
                  name="pono_orderno"
                  placeholder="Enter PO NO./Order No. "
                  ref={register}
                  required
                  value={poNo}
                />
              </div>
            </div>
          </div> */}
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                EHD/CRD/Shipment Date:
              </label>
              <div className="col-sm-8 ">
                <input
                  required
                  type="date"
                  style={inputStyle}
                  name="ehd_crd_shipmentdate"
                  ref={register}
                  value={shipDate}
                  onChange={(e) => {
                    setShipDate(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Beneficary Company:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  name="BeneficaryName"
                  control={control}
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={benificiaryOptions}
                      onChange={(val) => {
                        setSelectedBenificiary({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedBenificiary.label,
                        value: selectedBenificiary.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Assign Company:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  name="AssignTo"
                  control={control}
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={assignToOptions}
                      onChange={(val) => {
                        setSelectedAssignTo({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedAssignTo.label,
                        value: selectedAssignTo.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Destination Place:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  name="DestinationPlace"
                  control={control}
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={destinationPlacesOption}
                      onChange={(val) => {
                        setSelectedDestinationPlaces({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedDestinationPlaces.label,
                        value: selectedDestinationPlaces.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="row form-group">
              <label className="col-sm-4  control-label required">
                Delivery Place:
              </label>
              <div className="col-sm-8 ">
                <Controller
                  name="DeliveryPlace"
                  control={control}
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({
                          ...provided,
                          zIndex: 9999,
                        }),
                      }}
                      options={destinationPlacesOption}
                      onChange={(val) => {
                        setSelectedDeliveryPlaces({
                          label: val.label,
                          value: val.value,
                        });
                      }}
                      value={{
                        label: selectedDeliveryPlaces.label,
                        value: selectedDeliveryPlaces.value,
                      }}
                    />
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <MaterialTable
        title="Forecast List"
        columns={columns}
        data={forcastDataList}
        icons={tableIcons}
        style={{
          whiteSpace: "pre",
          overflowY: "auto",
          overflowX: "auto",
          textOverflow: "ellipsis",
        }}
        options={{
          // selection: true,
          showTitle: true,
          toolbar: true,
          search: true,
          paging: false,
          headerStyle: {
            position: "sticky",
            backgroundColor: "#5E936C",
            color: "#fff",
            fontSize: "12px",
            overflow: "hidden",
            textAlign: "center",
            padding: "5px",
          },
          cellStyle: {
            height: "15px",
            padding: "2px",
            textAlign: "center",
          },
          rowStyle: {
            fontSize: "13px",
            border: "none",
          },
          width: "600px",
          maxBodyHeight: "400px",
          overflowY: "inherit",
          overflowX: "inherit",
          actionsColumnIndex: -1,
          addRowPosition: "first",
        }}
        //onSelectionChange={handleSelectChange}
      />
      <div className="col-md-12 row justify-content-end pt-3">
        <div
          style={{
            width: "150px",
            height: "30px",
            color: "black",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "2px",
            background: "#AED6CF",
          }}
        >
          {"Total Qty : " +
            forcastDataList.reduce((sum, item) => sum + item.totalqty, 0)}
        </div>
        <button
          disabled={forcastDataList.length < 1}
          type="button"
          className="btn btn-success rounded mt-0 ml-5 mr-0"
          onClick={() => SaveAllData()}
        >
          <i className="fa fa-file fa-md"> </i> Save
        </button>
      </div>
    </>
  );
}
export default ForecastFakePoGenerate;
