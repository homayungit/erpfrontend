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

function PolyWeightManagement() {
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
  const [PolyWeightDate, setPolyWeightDate] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: 0,
  });
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: 0 });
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
  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });

  //Create Carton Weight
  const [NoOfWeightCnt, setNoOfWeightCnt] = useState(0);
  const [Weight, setWeight] = useState(0);
  const [WeightData, setWeightData] = useState([]);
  const [AverageWeight, setAverageWeight] = useState(0);
  const [tableRowIndex, setTableRowIndex] = useState(null);
  const [tableTitle, setTableTitle] = useState(0);

  const [handleShowFeedbackSlNo, sethandleShowFeedbackSlNo] = useState(false);
  const handleCloseFeedbackSlNo = () => setShowFeedbackSlNo(false);
  const [showFeedbackSlNo, setShowFeedbackSlNo] = useState(false);

  useEffect(() => {
    loadBuyer();
    // loadCompany();
    loadMachineFloor();
    getDate();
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

  const getDate = () => {
    let today = new Date().toISOString().split("T")[0];
    setPolyWeightDate(today);
  };

  const loadCompany = () => {
    instance
      .post(
        `PolyPackCommon/get_poly_company_by_userId/${encodeURIComponent(
          userId
        )}`
      )
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(
        `PolyPackCommon/get_poly_floor_by_companyid/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  // const loadBuyer = (floorName) => {
  //   var companyId = selectedCompany.value;

  //   return instance
  //     .post(
  //       `PolyPackCommon/get_poly_buyer/${encodeURIComponent(
  //         companyId
  //       )}/${encodeURIComponent(floorName)}`
  //     )
  //     .then((res) => setBuyerOption(res.data.res));
  // };

  const loadBuyer = () => {
    return instance
      .post("PolyPackCommon/get_ppc_buyer_poly_rpt")
      .then((res) => {
        setBuyerOption(res.data.res);
      });
  };

  // const handleChangeBuyer = (value) => {
  //   var companyId = selectedCompany.value;
  //   var floorName = selectedFloor.label;

  //   instance
  //     .post(
  //       `PolyPackCommon/get_poly_season/${encodeURIComponent(
  //         companyId
  //       )}/${encodeURIComponent(floorName)}/${encodeURIComponent(value)}`
  //     )
  //     .then((res) => setSeasonOption(res.data.res));
  // };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(
        `PolyPackCommon/get_ppc_season_poly_rpt/${encodeURIComponent(buyer)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  // const handleChangeSeason = (value) => {
  //   var companyId = selectedCompany.value;
  //   var floorName = selectedFloor.label;
  //   var buyerId = selectedBuyer.value;

  //   instance
  //     .post(
  //       `PolyPackCommon/get_poly_style/${encodeURIComponent(
  //         companyId
  //       )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
  //         buyerId
  //       )}/${encodeURIComponent(value)}`
  //     )
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const handleChangeSeason = (value) => {
    var buyer = selectedBuyer.value;
    instance
      .post(
        `PolyPackCommon/get_ppc_style_poly_rpt/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const handleChangeStyle = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;

    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var operation = 0;

    instance
      .post(
        `PolyPackCommon/get_poly_po/${encodeURIComponent(
          companyId
        )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          value
        )}/${encodeURIComponent(operation)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  // const handleChangePo = (value) => {
  //   debugger;
  //   var companyId = selectedCompany.value;
  //   var floorName = selectedFloor.label;

  //   var buyerId = selectedBuyer.value;
  //   var seasonId = selectedSeason.value;
  //   // var styleId = selectedStyle.value;
  //   var styleId = value;
  //   var operation = 0;
  //   var po = "0";

  //   instance
  //     .post(
  //       `PolyPackCommon/get_poly_color/${encodeURIComponent(
  //         companyId
  //       )}/${encodeURIComponent(floorName)}/${encodeURIComponent(
  //         buyerId
  //       )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
  //         styleId
  //       )}/${encodeURIComponent(operation)}/${encodeURIComponent(po)}`
  //     )
  //     .then((res) => setColorOption(res.data.res));
  // };

  const handleChangePo = (value) => {
    debugger;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;

    instance
      .post(
        `PolyPackCommon/get_weight_msg_color/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const GetWeightPolyData = () => {
    var CompanyId = selectedCompany.value,
      FloorName = selectedFloor.label,
      buyerId = selectedBuyer.value,
      seasonId = selectedSeason.value,
      styleId = selectedStyle.value,
      po = selectedPo.label ? selectedPo.label : "0",
      color = selectedColor.label;

    console.log(po + "  " + color);

    if (
      // CompanyId &&
      // FloorName &&
      buyerId &&
      seasonId &&
      styleId &&
      color &&
      selectedMachineFloor.label &&
      selectedMachine.value
    ) {
      setData([]);
      instance
        .post(
          `PolyEntry/get_weight_poly_data/${encodeURIComponent(
            CompanyId ? CompanyId : "0"
          )}/${encodeURIComponent(
            FloorName ? FloorName : "0"
          )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(styleId)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          var Result = JSON.parse(res.data.res);
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(Result);

            setWeightData([]);
            setTableRowIndex(null);
            setAverageWeight(0);
            setNoOfWeightCnt(0);
            setTableTitle("");

            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Please Select All Required Fields!!!`);
    }
  };

  const resetForm = (e) => {
    getDate();

    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });

    setSelectedMachineFloor({ label: "", value: "" });
    setMachineOption([]);
    setSelectedMachine({ label: "", value: "", code: "", description: "" });
    setWeightData([]);
    setTableRowIndex(null);
    setAverageWeight(0);
    setNoOfWeightCnt(0);
    setTableTitle("");
    setData([]);
    setIsSubmitDisabled(false);
  };

  const SaveResetForm = (e) => {
    getDate();
    setSelectedMachineFloor({ label: "", value: "" });
    setMachineOption([]);
    setSelectedMachine({ label: "", value: "", code: "", description: "" });
    setData([]);
    setIsSubmitDisabled(true);
  };

  const FnAddWeight = () => {
    if (
      selectedMachineFloor.label &&
      selectedMachine.value &&
      selectedMachine.code &&
      selectedMachine.description
    ) {
      // setTimeout(function () {
      //   SaveResetForm();
      // }, 1000);

      instance
        .post(
          `TcpServer/StartServer/${encodeURIComponent(
            selectedMachine.description
          )}/${parseInt(selectedMachine.code)}`
        )
        .then((res) => {
          if (res.data == "Machine not connected") {
            toast.dark("Machine not connected");
          } else if (res.data == "System Error....") {
            toast.dark("System Error....");
          } else {
            setWeight(parseFloat(res.data).toFixed(3));
          }
        });
    } else {
      toast.error(`Please select weight machine`);
    }
  };

  var columns = [
    // {
    //   title: "Po",
    //   field: "PoNo",
    // },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Poly Qty",
      field: "TotalPolyQty",
    },
    {
      // width: "2%",
      headerStyle: {
        backgroundColor: "#B666D2",
      },
      screenCenter: true,
      render: (rowData) => (
        <button
          style={{ borderRadius: "4px", fontSize: "8px" }}
          className="btn btn-outline-info btn-sm"
          onClick={() => {
            setWeightData(rowData.netweightdtldata);
            sethandleShowFeedbackSlNo(true);
            setTableRowIndex(rowData.tableData.id);
            setTableTitle("NET WEIGHT");
            setNoOfWeightCnt(
              rowData.netweightdtldata ? rowData.netweightdtldata.length : ""
            );
            setAverageWeight(
              rowData.AddedNetWeight ? rowData.AddedNetWeight : 0
            );
            setWeight(0);
          }}
          type="button"
        >
          <i
            className="fa fa-plus"
            style={{
              fontSize: "10px",
              color: "#FF00FF",
              fontWeight: "bold",
            }}
          ></i>
        </button>
      ),
    },
    {
      title: "net net weight",
      field: "AddedNetWeight",
      // width: "2%",
      render: (rowData) =>
        rowData.AddedNetWeight
          ? parseFloat(rowData.AddedNetWeight).toFixed(3)
          : "",
      headerStyle: {
        backgroundColor: "#B666D2",
      },
    },
    {
      headerStyle: {
        backgroundColor: "#FF8674",
      },
      // width: "2%",
      screenCenter: true,
      render: (rowData) => (
        <button
          style={{ borderRadius: "4px", fontSize: "8px" }}
          className="btn btn-outline-info btn-sm"
          onClick={() => {
            debugger;
            setWeightData(rowData.grossweightdtldata);
            sethandleShowFeedbackSlNo(true);
            setTableRowIndex(rowData.tableData.id);
            setTableTitle("GROSS WEIGHT");
            setNoOfWeightCnt(
              rowData.grossweightdtldata
                ? rowData.grossweightdtldata.length
                : ""
            );
            setAverageWeight(
              rowData.AddedGrossWeight ? rowData.AddedGrossWeight : 0
            );
            setWeight(0);
          }}
          type="button"
        >
          <i
            className="fa fa-plus"
            style={{
              fontSize: "10px",
              color: "#FF00FF",
              fontWeight: "bold",
            }}
          ></i>
        </button>
      ),
    },
    {
      title: "net weight",
      field: "AddedGrossWeight",
      // width: "2%",
      render: (rowData) =>
        rowData.AddedGrossWeight
          ? parseFloat(rowData.AddedGrossWeight).toFixed(3)
          : "",
      headerStyle: {
        backgroundColor: "#FF8674",
      },
    },
    // {
    //   title: "Ship Date",
    //   field: "ShipDate",
    // },
    // {
    //   title: "Buy Date",
    //   field: "BuyDate",
    // },
    // {
    //   title: "Proto",
    //   field: "ProtoNo",
    // },
    // {
    //   title: "Set Code",
    //   field: "SetCode",
    // },
    // {
    //   title: "Destination",
    //   field: "DestinationPlace",
    // },
    // {
    //   title: "Delivery Place",
    //   field: "DeliveryPlace",
    // },
    // {
    //   title: "Item Number",
    //   field: "ItemNumber",
    // },
  ];

  var columns2 = [
    {
      title: "No of Weight count",
      field: "sl",
      width: "70px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "weight",
      field: "weight",
      width: "150px",
    },
  ];

  const handleRowAdd = () => {
    if (Weight) {
      var tableRowData = {},
        NewData = [],
        vAvgWeight = Weight,
        vLength = 1;

      if (WeightData) {
        vLength = WeightData.length + vLength;

        WeightData.map((e) => {
          vAvgWeight = parseFloat(vAvgWeight) + parseFloat(e.weight);
        });

        tableRowData.weight = Weight;
        NewData.push(tableRowData);
        setWeightData([...WeightData, ...NewData]);
      } else {
        tableRowData.weight = Weight;
        NewData.push(tableRowData);
        setWeightData([...NewData]);
      }

      setAverageWeight(
        (parseFloat(vAvgWeight) / parseFloat(vLength)).toFixed(3)
      );
      setWeight(0);
    } else {
      toast.error(`Please input weight first then try again`);
    }
  };

  const saveNetWeight = (status) => {
    debugger;
    if (WeightData) {
      if (NoOfWeightCnt == WeightData.length) {
        const vArray = WeightData.map((item) => item.weight);

        if (tableTitle == "NET WEIGHT") {
          data[tableRowIndex].netweightdtldata = WeightData;
          data[tableRowIndex].netweightdata = vArray.join(",");
          data[tableRowIndex].AddedNetWeight =
            parseFloat(AverageWeight).toFixed(3);
        } else if (tableTitle == "GROSS WEIGHT") {
          data[tableRowIndex].grossweightdtldata = WeightData;
          data[tableRowIndex].grossweightdata = vArray.join(",");
          data[tableRowIndex].AddedGrossWeight =
            parseFloat(AverageWeight).toFixed(3);
        }

        if (parseInt(data[tableRowIndex].id) > 0) {
          data[tableRowIndex].dmstatus = "UPD";
        } else {
          data[tableRowIndex].dmstatus = "INT";
        }

        setWeightData([]);
        sethandleShowFeedbackSlNo(false);
        setTableRowIndex(null);
        setAverageWeight(0);
        setNoOfWeightCnt(0);
        setTableTitle("");
      } else {
        toast.error(`No of weight carton & added quantity not equal`);
      }
    } else {
      toast.error(`Data not found!!!`);
    }
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];

    data?.forEach((e) => {
      if (
        ["UPD", "INT"].includes(e.dmstatus) &&
        e.AddedNetWeight &&
        e.AddedGrossWeight
      ) {
        DetailArray.push({
          id: e.id ? e.id : 0,
          pono: e.PoNo ? e.PoNo : "0",
          color: selectedColor.label,
          size: e.Size,

          addednetweight: parseFloat(e.AddedNetWeight).toFixed(3),
          addednetweightdtl: e.netweightdata,
          addedgrossweight: parseFloat(e.AddedGrossWeight).toFixed(3),
          addedgrossweightdtl: e.grossweightdata,
          dmstatus: e.dmstatus,

          shipdate: e.ShipDate,
          buydate: e.BuyDate,
          protono: e.ProtoNo,
          setcode: e.SetCode,
          destinationplace: e.DestinationPlace,
          deliveryplace: e.DeliveryPlace,
          itemnumber: e.ItemNumber,
          active: 1,
          ssogno: 0,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    const masterData = {};
    masterData.id = 0;
    masterData.weightdate = PolyWeightDate;
    masterData.machinefloorname = selectedMachineFloor.label;
    masterData.machineweightid = parseInt(selectedMachine.value);
    // masterData.companyid = selectedCompany.value;
    masterData.companyid = 0;
    // masterData.floorname = selectedFloor.label;
    masterData.floorname = "0";
    masterData.buyerid = selectedBuyer.value;
    masterData.seasonid = selectedSeason.value;
    masterData.styleid = selectedStyle.value;
    masterData.comments = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (DetailArray.length > 0) {
      instance
        .post("PolyEntry/CreateUpdatePolyWeight", JSON.stringify(master))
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
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Poly Company:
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setFloorOption([]);
                            setSelectedFloor({ label: "", value: "" });
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            setSelectedMachineFloor({ label: "", value: "" });

                            setSelectedMachineFloor({ label: "", value: "" });
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setData([]);
                            setIsSubmitDisabled(false);
                            getDate();

                            loadFloor(e.value);
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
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
                    <label className="control-label required">
                      Poly Floor:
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
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);

                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            setSelectedMachineFloor({ label: "", value: "" });
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setData([]);
                            setIsSubmitDisabled(false);
                            getDate();

                            loadBuyer(e.label);
                            setSelectedFloor({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloor.value,
                            label: selectedFloor.label,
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            setSelectedMachineFloor({ label: "", value: "" });
                            setMachineOption([]);
                            setSelectedMachine({
                              label: "",
                              value: "",
                              code: "",
                              description: "",
                            });
                            setData([]);
                            setIsSubmitDisabled(false);
                            getDate();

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
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

                              setSelectedMachineFloor({ label: "", value: "" });
                              setMachineOption([]);
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              });
                              setData([]);
                              setIsSubmitDisabled(false);
                              getDate();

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
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSelectedMachineFloor({ label: "", value: "" }),
                              setMachineOption([]),
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              }),
                              setData([]),
                              setIsSubmitDisabled(false),
                              getDate(),

                              handleChangeStyle(val.value),
                              handleChangePo(val.value),

                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" })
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
                    <label className="control-label required">Color:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      control={control}
                      name="color"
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedMachineFloor({ label: "", value: "" }),
                              setMachineOption([]),
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              }),
                              setData([]),
                              setIsSubmitDisabled(false),
                              getDate(),

                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedColor.label,
                            value: selectedColor.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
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
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setSelectedMachineFloor({ label: "", value: "" }),
                              setMachineOption([]),
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              }),
                              setData([]),
                              setIsSubmitDisabled(false),
                              getDate(),

                              handleChangePo(val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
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
              
            </div> */}
          </div>
        </div>
      </div>

      <div className="card">
        <div>
          <div
            className="card-body"
            style={{
              backgroundColor: "#0DCAF0",
              paddingTop: "5px",
              borderRadius: "4px",
              paddingTop: "10px",
            }}
          >
            <>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Date:</label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        value={PolyWeightDate}
                        onChange={(e) => {
                          setPolyWeightDate(e.target.value);
                        }}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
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
                              setMachineOption([]);
                              setSelectedMachine({
                                label: "",
                                value: "",
                                code: "",
                                description: "",
                              });
                              setData([]);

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
                              setSelectedMachine({
                                label: e.label,
                                value: e.value,
                                code: e.code,
                                description: e.description,
                              });
                              setData([]);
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
                <div className="form-group col-md-3">
                  <div className="row justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        onClick={GetWeightPolyData}
                        style={{ borderRadius: "4px" }}
                      >
                        <i className="fa fa-search"></i>Find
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
                        minBodyHeight: "300px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>
              )}
            </>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div className="form-row justify-content-end">
          <div className="form-group col-md-4 justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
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
      )}

      {/* Create Poly Weight*/}
      <React.Fragment>
        <Modal
          show={handleShowFeedbackSlNo}
          onHide={handleCloseFeedbackSlNo}
          backdrop="static"
          keyboard={false}
          size="lg"
          centered
        >
          <Modal.Header
            // style={{ backgroundColor: "rgb(5 140 17)" }}
            style={{
              backgroundColor:
                tableTitle == "NET WEIGHT" ? "#B666D2" : "#FF8674",
            }}
            onClick={(e) => {
              setWeightData([]);
              sethandleShowFeedbackSlNo(false);
              setTableRowIndex(null);
              setAverageWeight(0);
              setNoOfWeightCnt(0);
              setWeight(0);
              setTableTitle("");
            }}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                {tableTitle} DETAILS
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-2 control-label required">
                      No of W-Count:
                    </label>
                    <div className="col-md-2">
                      <input
                        type="number"
                        style={inputStyle}
                        defaultValue={NoOfWeightCnt ? NoOfWeightCnt : ""}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setNoOfWeightCnt(e.target.value);
                        }}
                      />
                    </div>
                    <div className="col-md-4">
                      <input
                        type="text"
                        style={inputStyle}
                        value={Weight}
                        readOnly
                      />
                    </div>
                    <div className="col-md-4 d-md-flex justify-content-md-end">
                      {NoOfWeightCnt > 0 && (
                        <button
                          style={{ borderRadius: "4px" }}
                          className="btn btn-outline-info btn-sm"
                          onClick={() => {
                            FnAddWeight();
                          }}
                          type="button"
                        >
                          <i
                            className="fas fa-sync"
                            style={{
                              fontSize: "10px",
                              color: "#FF00FF",
                              fontWeight: "bold",
                            }}
                          ></i>
                        </button>
                      )}

                      <button
                        id="btnAddNew"
                        className="btn bg-primary text-white"
                        style={{
                          padding: "7px",
                          borderRadius: "4px",
                        }}
                        type="button"
                        onClick={handleRowAdd}
                        disabled={
                          NoOfWeightCnt > 0 &&
                          NoOfWeightCnt == (WeightData ? WeightData.length : 0)
                            ? true
                            : false
                        }
                      >
                        <i className="fa fa-plus-circle"></i>Add List
                      </button>
                      {/* <Button
                        variant="danger"
                        onClick={resetForm}
                        style={{ borderRadius: "4px" }}
                      >
                        Reset
                      </Button> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns2}
                  title="Packing Details"
                  icons={tableIcons}
                  data={WeightData}
                  style={{
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    paging: false,
                    search: false,
                    toolbar: false,
                    headerStyle: {
                      position: "sticky",
                      top: "0",
                      backgroundColor: "#3c8dbc",
                      fontSize: "11px",
                      textTransform: "uppercase",
                    },
                    rowStyle: {
                      transition: "all 300000ms ease 0s",
                      backgroundColor: "white",
                      color: "black",
                      opacity: "6.2 !important",
                    },
                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
          </Modal.Body>
          <Modal.Footer>
            <p
              style={{
                width: "60%",
                textAlign: "center",
                color: "blueviolet",
                fontWeight: "bold",
              }}
            >
              Average Weight:&nbsp;&nbsp;{AverageWeight}
            </p>
            <Button
              variant="primary"
              onClick={saveNetWeight}
              style={{ borderRadius: "4px" }}
            >
              Save
            </Button>
            <Button
              variant="danger"
              onClick={(e) => {
                setWeightData([]);
                sethandleShowFeedbackSlNo(false);
                setTableRowIndex(null);
                setAverageWeight(0);
                setNoOfWeightCnt(0);
                setWeight(0);
                setTableTitle("");
              }}
              style={{ borderRadius: "4px" }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    </>
  );
}
export default PolyWeightManagement;
