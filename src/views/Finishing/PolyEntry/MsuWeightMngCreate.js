import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { round, set, size } from "lodash";
import { Button, Modal } from "react-bootstrap";
import ReportBaseURL from "src/axios/ReportUrl";
import $ from "jquery";

function MsuWeightMngCreate() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);

  const [machineFloorOption, setMachineFloorOption] = useState([]);
  const [selectedMachineFloor, setSelectedMachineFloor] = useState({
    label: "",
    value: "",
  });
  const [machineOption, setMachineOption] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState({
    label: "",
    value: "",
    code: "",
    description: "",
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
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [weight, setWeight] = useState(0);
  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    loadMachineFloor();
    loadBuyer();
    loadMeasurement();
  }, []);

  const loadMachineFloor = () => {
    instance.post(`PolyEntry/get_machine_floor`).then((res) => {
      setMachineFloorOption(res.data.res);
    });
  };

  const loadMachine = (floorName) => {
    instance
      .post(
        `PolyEntry/get_machine_credentials/${encodeURIComponent(floorName)}`
      )
      .then((res) => {
        setMachineOption(res.data.res);

        setSelectedMachine({
          label: res.data.res[0].label,
          value: res.data.res[0].value,
          code: res.data.res[0].code,
          description: res.data.res[0].description,
        });
      });
  };

  const loadBuyer = () => {
    return instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (buyerId) => {
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyerId)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const handleChangeSeason = (seasonId) => {
    var buyerId = selectedBuyer.value;

    instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadMeasurement = () => {
    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setCartonMeasurementOption(res.data.res));
  };

  const GetMsuWeightData = (MsuId) => {
    var buyerId = selectedBuyer.value,
      seasonId = selectedSeason.value,
      styleId = selectedStyle.value;

    var vExistDataCheck = 0;

    data.map((e) => {
      if (
        buyerId == e.BuyerId &&
        seasonId == e.SeasonId &&
        styleId == e.StyleId &&
        MsuId == e.MsuId
      ) {
        vExistDataCheck = 1;
      }
    });

    if (parseInt(vExistDataCheck) == 0) {
      instance
        .post(
          `PolyEntry/get_msu_weight_data/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(MsuId)}`
        )
        .then((res) => {
          debugger;
          var Result = JSON.parse(res.data.res);

          if (Result != null) {
            Result[0].customSl = data.length + 1;
            data.push(Result[0]);
            setData((data) => [...data]);
          }
        });
    } else {
      toast.warning(`Data already added`);
    }
  };

  const resetForm = (e) => {
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });
    setSelectedMachineFloor({ label: "", value: "" });
    setMachineOption([]);
    setSelectedMachine({ label: "", value: "", code: "", description: "" });
    setWeight(0);
    setData([]);
    setIsSubmitDisabled(false);
  };

  const SaveResetForm = (e) => {
    setSelectedCartonMeasurement({ label: "", value: "" });
    setWeight(0);
    setData([]);
    setIsSubmitDisabled(false);
  };

  const AddToList = () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedMachineFloor.label &&
      selectedMachine.value &&
      selectedCartonMeasurement.value &&
      weight
    ) {
      var masterData = {},
        vExistDataCheck = 0;

      data.map((e) => {
        if (
          selectedBuyer.value == e.BuyerId &&
          selectedSeason.value == e.SeasonId &&
          selectedStyle.value == e.StyleId &&
          selectedCartonMeasurement.value == e.MsuId
        ) {
          vExistDataCheck = 1;
        }
      });

      if (parseInt(vExistDataCheck) == 0) {
        masterData.customSl = data.length + 1;
        masterData.BuyerId = parseInt(selectedBuyer.value);
        masterData.Buyer = selectedBuyer.label;
        masterData.SeasonId = parseInt(selectedSeason.value);
        masterData.Season = selectedSeason.label;
        masterData.StyleId = parseInt(selectedStyle.value);
        masterData.Style = selectedStyle.label;
        masterData.MsuId = parseInt(selectedCartonMeasurement.value);
        masterData.MSU = selectedCartonMeasurement.label;
        masterData.AddedWeight = parseFloat(weight).toFixed(3);
        masterData.ChangeWeight = 0;
        masterData.machinefloorname = selectedMachineFloor.label;
        masterData.machineweightid = parseInt(selectedMachine.value);
        masterData.machineweightname = selectedMachine.label;

        data.push(masterData);
        setData((data) => [...data]);
        setSelectedCartonMeasurement({ label: "", value: "" });
        setWeight(0);
      } else {
        toast.warning(`Data already added`);
      }
    } else {
      toast.error(`Please Select All Required Fields!!!`);
    }
  };

  const AddWeight = () => {
    if (
      selectedMachineFloor.label &&
      selectedMachine.value &&
      selectedMachine.code &&
      selectedMachine.description
    ) {
      instance
        .post(
          `TcpServer/StartServer/${encodeURIComponent(
            selectedMachine.description
          )}/${parseInt(selectedMachine.code)}`
        )
        .then((res) => {
          if (res.data === "Machine not connected") {
            toast.dark("Machine not connected");
          } else if (res.data === "System Error....") {
            toast.dark("System Error....");
          } else {
            setWeight(parseFloat(res.data).toFixed(3));
          }
        });
    } else {
      toast.error(`Please select weight machine`);
    }
  };

  const ChangeWeight = (TableId) => {
    if (
      selectedMachineFloor.label &&
      selectedMachine.value &&
      selectedMachine.code &&
      selectedMachine.description
    ) {
      instance
        .post(
          `TcpServer/StartServer/${encodeURIComponent(
            selectedMachine.description
          )}/${parseInt(selectedMachine.code)}`
        )
        .then((res) => {
          if (res.data === "Machine not connected") {
            toast.dark("Machine not connected");
          } else if (res.data === "System Error....") {
            toast.dark("System Error....");
          } else {
            data.map((e) => {
              if (e.tableData.id === TableId) {
                e.ChangeWeight = parseFloat(res.data).toFixed(3);
              }
            });
            setData((data) => [...data]);
          }
        });
    } else {
      toast.error(`Please select weight machine`);
    }
  };

  var columns = [
    {
      title: "SL",
      field: "customSl",
      defaultSort: "desc",
      render: (rowData) => (
        <div
          style={{
            color: "Blue",
            backgroundColor: "#FFF8DC",
            fontSize: "20px",
            fontWeight: "Bold",
          }}
        >
          {rowData.customSl}
        </div>
      ),
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "Style",
      field: "Style",
    },
    {
      title: "MSU",
      field: "MSU",
    },
    {
      title: "weight machine",
      field: "machineweightname",
    },
    {
      title: "added weight",
      field: "AddedWeight",
      render: (rowData) =>
        rowData.AddedWeight ? parseFloat(rowData.AddedWeight).toFixed(3) : "",
      headerStyle: {
        backgroundColor: "#B666D2",
      },
    },
    {
      headerStyle: {
        backgroundColor: "#FF8674",
      },
      screenCenter: true,
      render: (rowData) => (
        <button
          style={{ borderRadius: "4px" }}
          className="btn btn-outline-info btn-sm"
          onClick={() => {
            ChangeWeight(rowData.tableData.id);
          }}
          type="button"
          disabled={rowData.AddedWeight ? false : true}
        >
          <i
            className="fas fa-sync"
            style={{
              fontSize: "9px",
              color: "red",
              fontWeight: "bold",
            }}
          ></i>
        </button>
      ),
    },
    {
      title: "change weight",
      field: "ChangeWeight",
      render: (rowData) =>
        rowData.ChangeWeight ? parseFloat(rowData.ChangeWeight).toFixed(3) : "",
      headerStyle: {
        backgroundColor: "#FF8674",
      },
    },
    {
      title: "Status",
      field: "Status",
      render: (rowData) => (rowData.Id ? "Exist Data" : ""),
    },
  ];

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    data?.forEach((e) => {
      if (e.Id ? e.ChangeWeight : e.AddedWeight) {
        DetailArray.push({
          id: e.Id ? e.Id : 0,
          buyerid: e.BuyerId,
          seasonid: e.SeasonId,
          styleid: e.StyleId,
          msuid: e.MsuId,
          machinefloorname: e.machinefloorname,
          machineweightid: e.machineweightid,
          addedweight: parseFloat(e.AddedWeight).toFixed(3),
          changeweight: parseFloat(e.ChangeWeight).toFixed(3),
          active: 1,
          ssogno: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    if (DetailArray.length > 0) {
      instance
        .post("PolyEntry/CreateUpdateMsuWeight", JSON.stringify(DetailArray))
        .then((res) => {
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) > 0) {
            toast.success(`Successfully Saved`);

            setTimeout(function () {
              SaveResetForm();
            }, 1000);
          } else {
            toast.error(`Data not saved`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Details data not found`);
      setIsSubmitDisabled(false);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{
              backgroundColor: "#b6e2b6",
              paddingTop: "5px",
              borderRadius: "4px",
            }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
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
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedCartonMeasurement({
                              label: "",
                              value: "",
                            });
                            setSelectedMachineFloor({ label: "", value: "" });
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setWeight(0);
                            setData([]);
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
                    <label className="col-md-4  control-label required">
                      Season :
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

                              setSelectedStyle({ label: "", value: "" });
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              });
                              setSelectedMachineFloor({ label: "", value: "" });
                              setMachineOption([]);
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              });
                              setWeight(0);
                              setData([]);
                              setIsSubmitDisabled(false);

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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Style:</label>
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
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedCartonMeasurement({
                                label: "",
                                value: "",
                              }),
                              setSelectedMachineFloor({ label: "", value: "" }),
                              setMachineOption([]),
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              }),
                              setWeight(0),
                              setData([]),
                              setIsSubmitDisabled(false),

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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">MS. Unit:</label>
                  </div>
                  <div className="col-lg-8">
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
                          options={cartonMeasurementOption}
                          onChange={(val) => {
                            if (selectedStyle.value) {
                              setWeight(0);
                              setIsSubmitDisabled(false);

                              setSelectedCartonMeasurement({
                                label: val.label,
                                value: val.value,
                              });
                              GetMsuWeightData(val.value);
                            } else {
                              toast.error(`Please select style first`);
                            }
                          }}
                          value={{
                            label: selectedCartonMeasurement.label,
                            value: selectedCartonMeasurement.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      From Floor:
                    </label>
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
                          options={machineFloorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setSelectedMachineFloor({
                              label: e.label,
                              value: e.value,
                            });
                            loadMachine(e.label);
                          }}
                          value={{
                            value: selectedMachineFloor.value,
                            label: selectedMachineFloor.label,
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
                    <label className="control-label required">
                      Weight Machine:
                    </label>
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
                          options={machineOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setWeight(0);
                            setSelectedMachine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              description: e.description,
                            });
                          }}
                          value={{
                            value: selectedMachine.value,
                            label: selectedMachine.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-4">
                <div className="row form-group">
                  <div className="col-md-3"></div>
                  <div className="col-md-3">
                    <input
                      type="text"
                      style={{
                        width: "100%",
                        height: "34px",
                        border: "1px solid #ced4da",
                        borderRadius: "4px",
                        color: "black",
                        fontWeight: "bold",
                        backgroundColor: weight ? "rgb(243 197 243)" : "white",
                      }}
                      value={weight}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setWeight(e.target.value);
                      }}
                      readOnly
                    />
                  </div>
                  <div className="col-md-6" style={{ marginLeft: "-15px" }}>
                    <button
                      style={{
                        borderRadius: "4px",
                        backgroundColor: "#B666D2",
                        marginTop: "-3px",
                        color: "yellow",
                      }}
                      className="btn "
                      onClick={() => {
                        AddWeight();
                      }}
                      type="button"
                      //   disabled={rowData.AddedWeight ? true : false}
                    >
                      <i
                        className="fa fa-plus-circle"
                        style={{ color: "yellow" }}
                      ></i>{" "}
                      add weight
                    </button>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-2">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={AddToList}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-plus"></i>add to list
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{ borderRadius: "4px" }}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {data.length > 0 && (
              <>
                {" "}
                <div className="form-row">
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        title="PRODUCTION DETAILS"
                        // onSelectionChange={handleSelectChange}
                        columns={columns}
                        data={data}
                        icons={tableIcons}
                        style={{
                          whiteSpace: "pre",
                          overflowY: "auto",
                          textOverflow: "ellipsis",
                        }}
                        options={{
                          selection: false,
                          showTitle: false,
                          toolbar: true,
                          search: true,
                          paging: false,
                          headerStyle: {
                            position: "sticky",
                            top: "0",
                            backgroundColor: "#3c8dbc",
                            color: "#fff",
                            // <--- ADD THIS AND IT WILL WORK
                            height: 10,
                            width: 10,
                            fontSize: "11px",
                            overflow: "hidden",
                            textAlign: "left",
                            textTransform: "uppercase",
                            paddingTop: "6px",
                            paddingBottom: "6px",
                          },
                          cellStyle: {
                            backgroundColor: "white",
                            color: "black",
                            height: "15px",
                            padding: "8px",
                            textAlign: "left",
                            paddingLeft: "15px",
                          },
                          rowStyle: {
                            fontSize: "12px",
                            border: "none",
                            height: "10px",
                            padding: "3px",
                          },
                          width: "600px",
                          minBodyHeight: "500px",
                          overflowY: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div className="form-row justify-content-end">
                      <div className="form-group col-md-4 justify-content-end">
                        <div
                          className="pull-right"
                          style={{ marginRight: "1.5em" }}
                        >
                          <button
                            className="btn btn-primary"
                            onClick={(e) => {
                              setIsSubmitDisabled(true);
                              postAllData();
                            }}
                            disabled={isSubmitDisabled}
                            style={{ borderRadius: "4px" }}
                          >
                            {" "}
                            <i className="fa fa-floppy-o "></i>
                            Submit
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default MsuWeightMngCreate;
