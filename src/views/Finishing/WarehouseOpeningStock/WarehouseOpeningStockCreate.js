import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import jwt_decode from "jwt-decode";
import $ from "jquery";
import makeAnimated from "react-select/animated";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";

function PoTransferOrderCreate() {
  const globalValue = useContext(GlobalValue);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const [cartonMeasurementOption, setCartonMeasurementOption] = useState([]);
  const [selectedCartonMeasurement, setSelectedCartonMeasurement] = useState({
    label: "",
    value: "",
  });

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [cartonType, setCartonTypeOption] = useState([
    {
      label: "Solid",
      value: "1",
    },
    {
      label: "Assort",
      value: "2",
    },
  ]);
  const [selectedCartonType, setSelectedCartonType] = useState({
    label: "",
    value: 0,
  });

  const [itemGMTData, setItemGMTData] = useState([]);
  const [selectedItemGMT, setSelectedItemGMT] = useState([]);
  const [bulkSize, setBulkSize] = useState("0");
  const [bulkSizeLabel, setBulkSizeLabel] = useState("0");

  const [modelOption, setModelOption] = useState();
  const [selectedModel, setSelectedModel] = useState([]);
  const [bulkModel, setBulkModel] = useState("0");

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });
  const [style, setStyle] = useState("");
  const [remarks, setRemarks] = useState("");
  const [fgModel, setFgModel] = useState("");
  const [colorName, setColorName] = useState("");
  const [poNo, setPoNo] = useState("");
  const [rowData, setRowData] = useState([]);
  const [rowNo, setRowNo] = useState();

  const [protoNoImpact, setProtoNoImpact] = useState("");
  const [itemNumberImpact, setItemNumberImpact] = useState("");
  const [destinationPlaceImpact, setDestinationPlaceImpact] = useState("");
  const [setCodeImpact, setSetCodeImpact] = useState("");
  const [shipDateImpact, setShipDateImpact] = useState("");
  const [buyDateImpact, setBuyDateImpact] = useState("");

  const [TotalCarton, setTotalCartion] = useState(0);
  const [TotalPcs, setTotalPCs] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    // marginRight: "10px",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
    // loadWarehouseLine();
    loadMeasurement();
    loadCompany();
    // loadColor();
  }, []);

  const loadSize = (season, search) => {
    var buyer = selectedBuyer.value;
    return instance
      .post(`Common/get_size_by_buyer_season/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(search)}`)
      .then((res) => setItemGMTData(res.data.res));
  };

  const loadCompany = () => {
    instance
      .post(`Common/GetDropDownCompany`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadMeasurement = () => {
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setCartonMeasurementOption(res.data.res));
  };

  const loadWarehouseLine = (companyid) => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyid)}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  // const loadColor = (season) => {
  //   return instance
  //     .post(`Common/get_color_by_buyer_season/${selectedBuyer.value}/${season}/${"0"}`)
  //     .then((res) => setColorOption(res.data.res));
  // };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance.post(`Common/buyerwiseseason/${
      encodeURIComponent(buyer)}`).then((res) => {
      setSeason(res.data.res);
    });
  };

  const handleChangeSeason = (season, search) => {
    debugger;
    var buyer = selectedBuyer.value;
    return instance
      .post(`Common/get_color_by_buyer_season/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(search)}`)
      .then((res) => setModelOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSeason([]);
    setStyleOption([]);
    setSelectedCompany({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSelectedSeason({ value: "", label: "" });
    setSelectedStyle({ value: "", label: "" });
    setSelectedItemGMT([]);
    setSelectedModel([]);
    setFgModel("");
    setColorName("");
    setPoNo("");
    setStyle("");
    setRemarks("");
    setModelOption([]);
    // setSelectedColor({ value: "", label: "" });

    setSelectedWarehouseLine({ value: "", label: "" });
    setRowNo();
    setRowData([]);
  };

  const handleRowDelete = (deletedData, resolve) => {
    debugger;
    const dataDelete = [...rowData];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setRowData([...dataDelete]);
    resolve();
  };

  const calculateCBM = (cbm, totalCarton) => {
    debugger;
    var cbm = cbm;
    var array = cbm.split("*");
    var length = array[0];
    var width = array[1];
    var height = array[2];

    var cbmvalue =
      ((((parseFloat(length) / 100) * parseFloat(width)) / 100) *
        parseFloat(height)) /
      100;
    var totalCBM = cbmvalue * parseInt(totalCarton);
    return parseFloat(totalCBM).toFixed(3);
  };

  const addRows = (rowNo) => {
    // setRowData(()=>[]);
    var rows = [];

    if (
      parseInt(rowNo) > 0 &&
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      style &&
      colorName &&
      poNo &&
      selectedWarehouseLine.value
    ) {
      for (var i = 0; i < parseInt(rowNo); i++) {
        rows.push({
          id: i + 1,
          size: "",
          sizeId: "",
          totalcarton: "",
          pcspercarton: "",
          totalpcsqty: "",
          cbmid: "",
          cbm: "",
          totalcbm: "",
          stack: "",
        });
      }
      setRowData(rows);
      setRowNo();
    } else {
      toast.warn("Please selected all the required fields");
    }
  };

  const impactSizeList = () => {
    debugger;
    var a = 0;
    rowData.forEach((element) => {
      element.shipDate =
        shipDateImpact == null ? element.shipDate : shipDateImpact;
      element.buyDate = buyDateImpact == null ? element.buyDate : buyDateImpact;
      element.protoNo = protoNoImpact == null ? element.protoNo : protoNoImpact;
      element.setCode = setCodeImpact == null ? element.setCode : setCodeImpact;
      element.destinationPlace =
        destinationPlaceImpact == null
          ? element.destinationPlace
          : destinationPlaceImpact;
      element.itemNumber =
        itemNumberImpact == null ? element.itemNumber : itemNumberImpact;
    });

    // setData([]);
    setRowData((prevMovies) => [...rowData]);

    setShipDateImpact(null);
    setBuyDateImpact(null);
    setProtoNoImpact(null);
    setSetCodeImpact(null);
    setDestinationPlaceImpact(null);

    setItemNumberImpact(null);

    $("#shipDateImpact").val("");
    $("#buyDateImpact").val("");
    $("#protoNoImpact").val("");
    $("#setCodeImpact").val("");
    $("#destinationPlace").val("");
    $("#itemNumberImpact").val("");
  };

  var columns = [
    {
      title: "SL",
      field: "id",
      width: "2%",
      // render: (rowData) =>
      //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Size",
      field: "size",
      width: "15%",
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="size"
            render={() => (
              <Select
                isMulti
                // isDisabled={data.length>0 && true}
                isClearable
                className="basic-multi-select"
                classNamePrefix="select"
                options={itemGMTData ? itemGMTData : []}
                // value={selectedItemGMT}
                components={animatedComponents}
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                onChange={(e) => {
                  if (e) {
                    debugger;
                    setSelectedItemGMT(e);
                    var check = e;
                    var sizVal = BulkDataToStringFn(e, "value");
                    var sizValLbl = BulkDataToStringFn(e, "label");
                    setBulkSize(sizVal);
                    setBulkSizeLabel(sizValLbl);
                    props.size = check;
                    props.sizeId = sizValLbl;
                  } else {
                    setSelectedItemGMT([]);
                    setBulkSize("0");
                    setBulkSizeLabel("0");
                    props.size = "";
                    props.sizeId = 0;
                  }
                }}
                // value={props.size = }
                value={
                  props.size
                  // props.sizeId
                }
              />
            )}
            ref={register}
          />
        );
      },
    },

    {
      title: "Type",
      field: "assort_or_solid",
      width: "7%",
      render: (props, olddata) => {
        return (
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
                options={cartonType ? cartonType : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedCartonType({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.assort_or_solidId = val.value),
                    (props.assort_or_solid = val.label)
                  )
                }
                // onInputChange={(e, value) => {

                //   if (value !== "") {
                //     loadSize(selectedSeason.value, e);
                //   }
                // }}

                value={{
                  label: props.assort_or_solid,
                  value: props.assort_or_solidId,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },

    {
      title: "Total Carton",
      field: "totalcarton",
      width: "6%",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.totalcarton}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
            min="0"
            step="1"
            onChange={(e) => {
              debugger;
              props.totalcarton = parseInt(e.target.value);
              props.totalcbm = calculateCBM(props.cbm, props.totalcarton);
              props.totalpcsqty =
                parseInt(props.totalcarton) * parseInt(props.pcspercarton);

              var vTotalCarton = 0;
              var vTotalPCs = 0;
              var vTotalCbm = 0;
              rowData.forEach((e) => {
                vTotalCarton =
                  parseInt(vTotalCarton) +
                  parseInt(e.totalcarton ? e.totalcarton : 0);
                vTotalPCs =
                  parseInt(vTotalPCs) +
                  parseInt(e.totalpcsqty ? e.totalpcsqty : 0);
                vTotalCbm =
                  parseFloat(vTotalCbm) +
                  parseFloat(e.totalcbm ? e.totalcbm : 0);
              });
              setTotalCartion(parseInt(vTotalCarton));
              setTotalPCs(parseInt(vTotalPCs));
              setTotalCbm(parseFloat(vTotalCbm).toFixed(3));
            }}
          />
        );
      },
    },
    {
      title: "PCB",
      field: "pcspercarton",
      width: "5%",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            // onWheel={(e) => e.target.blur()}
            defaultValue={props.pcspercarton}
            //  key={`${Math.floor(Math.random() * 1000)}-min`}
            min="0"
            step="1"
            onChange={(e) => {
              debugger;
              props.pcspercarton = parseInt(e.target.value);
              props.totalpcsqty = parseInt(e.target.value) * props.totalcarton;

              var vTotalPCs = 0;
              rowData.forEach((e) => {
                vTotalPCs =
                  parseInt(vTotalPCs) +
                  parseInt(e.totalpcsqty ? e.totalpcsqty : 0);
              });
              setTotalPCs(parseInt(vTotalPCs));

              setRowData((rowData) => [...rowData]);
            }}
          />
        );
      },
    },
    {
      title: "Total Pcs",
      field: "totalpcsqty",
      width: "5%",
    },
    {
      title: "CBM",
      field: "cbmid",
      width: "12%",
      render: (props, olddata) => {
        return (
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
                options={cartonMeasurementOption ? cartonMeasurementOption : []}
                onChange={(val) => {
                  var vTotalCbm = 0;
                  onChange(
                    (val.value, val.label),
                    (props.totalcbm = calculateCBM(
                      val.label,
                      props.totalcarton
                    )),
                    setSelectedCartonMeasurement({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.cbmid = val.value),
                    (props.cbm = val.label),
                    //cbm calculation
                    rowData.forEach((e) => {
                      vTotalCbm =
                        parseFloat(vTotalCbm) +
                        parseFloat(e.totalcbm ? e.totalcbm : 0);
                    }),
                    setTotalCbm(parseFloat(vTotalCbm).toFixed(3))
                    //end
                  );
                }}
                value={{
                  label: props.cbm,
                  value: props.cbmid,
                }}
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "Total CBM",
      field: "totalcbm",
      width: "5%",
    },
    {
      title: "Loose Pcs",
      field: "loosecarton",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.loosecarton}
            min="0"
            step="1"
            onChange={(e) => {
              props.loosecarton = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Stack",
      field: "stack",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.stack}
            min="0"
            step="1"
            onChange={(e) => {
              props.stack = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Ship Date",
      field: "shipDate",
      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="shipDate"
            id="shipDate"
            defaultValue={props.shipDate}
            onChange={(e) => {
              // setShipDate(e.target.value);
              props.shipDate = e.target.value;
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Buy Date",
      field: "buyDate",
      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="buyDate"
            id="buyDate"
            defaultValue={props.buyDate}
            onChange={(e) => {
              // setBuyDate(e.target.value);
              props.buyDate = e.target.value;
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Proto No",
      field: "protoNo",
      render: (props, olddata) => {
        return (
          <input
            autocomplete="off"
            type="text"
            style={inputStyle}
            name="protoNo"
            id="protoNo"
            defaultValue={props.protoNo}
            onChange={(e) => {
              props.protoNo = e.target.value;
              // setProtoNo(e.target.value);
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Set Code",
      field: "setCode",
      render: (props, olddata) => {
        return (
          <input
            autocomplete="off"
            type="text"
            style={inputStyle}
            name="setCode"
            id="setCode"
            defaultValue={props.setCode}
            onChange={(e) => {
              // setSetCode(e.target.value);
              props.setCode = e.target.value;
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
      render: (props, olddata) => {
        return (
          <textarea
            autocomplete="off"
            className="col-lg-12"
            // placeholder="Enter Remarks"
            defaultValue={props.destinationPlace}
            onChange={(e) => {
              props.destinationPlace = e.target.value;
              // setDestinationPlace(e.target.value);
            }}
            name="destinationPlace"
            id="destinationPlace"
          ></textarea>
        );
      },
    },
    {
      title: "Item Number",
      field: "itemNumber",
      render: (props, olddata) => {
        return (
          <input
            autocomplete="off"
            type="text"
            style={inputStyle}
            name="itemNumber"
            id="itemNumber"
            defaultValue={props.itemNumber}
            onChange={(e) => {
              props.itemNumber = e.target.value;
              // setItemNumber(e.target.value);
            }}
            ref={register}
          />
        );
      },
    },
  ];

  const postAllData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      style &&
      // selectedColor.label &&
      colorName &&
      selectedWarehouseLine.value &&
      poNo
    ) {
      instance
        .post(
          "openingStock/AddUpdateWarehouseOpeningStockMaster",
          JSON.stringify({
            id: 0,
            companyId: selectedCompany.value,
            buyerid: selectedBuyer.value,
            seasonid: selectedSeason.value,
            style: style,
            model: fgModel,
            color: colorName,
            po: poNo,
            warehouselineid: selectedWarehouseLine.value,
            assort_or_solid: "0",
            remarks: remarks,
            active: 1,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            debugger;
            rowData.forEach((elecment) => {
              if (elecment.totalcarton > 0 || elecment.loosecarton > 0) {
                instance
                  .post(
                    "openingStock/AddUpdateWarehouseOpeningStockDetails",
                    JSON.stringify({
                      id: 0,
                      openingstockmasterid: parseInt(res.data.res),
                      size: elecment.sizeId,
                      totalcarton:
                        elecment.totalcarton == "" ? 0 : elecment.totalcarton,
                      pcspercarton:
                        elecment.pcspercarton == "" ? 0 : elecment.pcspercarton,
                      totalpcsqty:
                        elecment.totalpcsqty == "" ? 0 : elecment.totalpcsqty,
                      cbmid: elecment.cbmid == "" ? 0 : elecment.cbmid,
                      totalcbm: elecment.totalcbm == "" ? 0 : elecment.totalcbm,
                      stack: elecment.stack == "" ? "0" : elecment.stack,
                      assort_or_solid: elecment.assort_or_solid
                        ? elecment.assort_or_solid
                        : "0",
                      shipdate: elecment.shipDate ? elecment.shipDate : "0",
                      buydate: elecment.buyDate ? elecment.buyDate : "0",
                      setcode: elecment.setCode ? elecment.setCode : "0",
                      destinationplace: elecment.destinationPlace
                        ? elecment.destinationPlace
                        : "0",
                      protono: elecment.protoNo ? elecment.protoNo : "0",
                      itemnumber: elecment.itemNumber
                        ? elecment.itemNumber
                        : "0",
                      active: 1,
                      loosecarton: parseInt(
                        elecment.loosecarton ? elecment.loosecarton : 0
                      ),

                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {});
              }
            });
          }

          // else if (parseInt(res.data.res) == 0) {
          //   toast.warn(`Data already exist`);
          // } else {
          //   toast.error(`Error`);
          // }

          // setTimeout(function () {
          //   backToList();
          // }, 1200);

          toast.success(`Successully Saved`);
          setTimeout(function () {
            backToList();
          }, 1200);
        });
    } else {
      setTimeout(function () {
        toast.error(`Please select all required fields`);
      }, 800);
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
                    <label className="control-label required">Company:</label>
                  </div>
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
                            loadWarehouseLine(e.value);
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
                            setSeason([]);
                            setStyle("");
                            setPoNo("");
                            setFgModel("");
                            setModelOption([]);
                            setSelectedModel([]);
                            setSelectedWarehouseLine({ value: "", label: "" });
                            setRemarks("");
                            setRowData([]);
                            setSelectedSeason({ value: "", label: "" });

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
                            options={season}
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            onChange={(e) => {
                              onChange(e.label);
                              setStyle("");
                              setPoNo("");
                              setFgModel("");
                              setModelOption([]);
                              setSelectedModel([]);
                              setSelectedWarehouseLine({
                                value: "",
                                label: "",
                              });
                              setRemarks("");
                              setRowData([]);

                              handleChangeSeason(e.value, "0");
                              loadSize(e.value, "0");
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
                    <div className="col-md-8 ">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="poNo"
                        id="poNo"
                        value={style}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setStyle(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">
                      FG Model / Color Code:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="fgModel"
                      id="fgModel"
                      value={fgModel}
                      ref={register({ required: true })}
                      onChange={(e) => {
                        setFgModel(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div> */}
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      FG Model /Color:
                    </label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="colorName"
                      id="colorName"
                      value={colorName}
                      // ref={register({ required: true })}
                      onChange={(e) => {
                        setColorName(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO:</label>
                  </div>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="poNo"
                      id="poNo"
                      value={poNo}
                      // ref={register({ required: true })}
                      onChange={(e) => {
                        setPoNo(e.target.value);
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      W/H Line :
                    </label>
                    <div className="col-md-8 ">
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
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedWarehouseLine({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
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

              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">Remarks:</label>
                    <div className="col-lg-8">
                      <textarea
                        autocomplete="off"
                        className="col-lg-12"
                        // placeholder="Enter Remarks"
                        value={remarks}
                        onChange={(e) => {
                          setRemarks(e.target.value);
                        }}
                        name="remarks"
                        id="remarks"
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div
                className="form-group col-md-12 justify-content-end"
                // style={{ paddingRight: "18px" }}
              >
                <div
                  className="pull-right"
                  // style={{ marginRight: "1.5em" }}
                >
                  {/* <input
                    autocomplete="off"
                    type="text"
                    style={{
                      width: "130px",
                      height: "37px",
                      borderBottomWidth: "4px",
                      borderTopWidth: "4px",
                      borderLeft: "4px",
                      borderBottomLeftRadius: "10px",
                      borderTopLeftRadius: "10px",
                    }}
                    name="rowNo"
                    id="rowNo"
                    value={rowNo}
                    ref={register({ required: true })}
                    onChange={(e) => {
                      setRowNo(e.target.value);
                    }}
                  /> */}
                  {/* <button
                    className="btn btn-primary"
                    style={{
                      marginRight: "100px",
                      marginLeft: "0px",
                      height: "38px",
                      width: "30px",
                      borderBottomRightRadius: "20px",
                      borderTopRightRadius: "20px",
                    }}
                    onClick={() => addRows(rowNo)}
                  >
                    <i className="fa fa-plus">Add Row </i>
                  </button> */}

                  <input
                    autocomplete="off"
                    type="number"
                    style={{
                      width: "70px",
                      height: "34px",
                      borderRadius: "10px",
                      border: "2px solid #1c8db9",
                      // borderBottomWidth: "4px",
                      // borderTopWidth: "4px",
                      // borderLeft: "4px",
                      // borderBottomLeftRadius: "10px",
                      // borderTopLeftRadius: "10px",
                    }}
                    name="rowNo"
                    id="rowNo"
                    value={rowNo ? rowNo : ""}
                    ref={register({ required: true })}
                    onChange={(e) => {
                      setRowNo(e.target.value);
                    }}
                  />

                  <button
                    className="btn btn-primary"
                    style={{
                      borderRadius: "7px",
                      margin: "2px",
                      marginRight: "200px",
                      width: "80px",
                      padding: "4px",
                      height: "35px",
                    }}
                    onClick={() => addRows(rowNo)}
                  >
                    <i className="fa fa-plus"> </i> add row
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ borderRadius: "5px" }}
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    data-toggle="tooltip"
                    data-placement="Back"
                    title="Close"
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {rowData.length > 0 && (
        <div
          className="card-body"
          style={{ backgroundColor: "#ecd9c6", paddingBottom: "5px" }}
        >
          <div className="form-row" style={{ paddingTop: "8px" }}>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Ship Date:</label>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="shipDateImpact"
                      id="shipDateImpact"
                      value={shipDateImpact}
                      onChange={(e) => {
                        setShipDateImpact(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Buy Date:</label>
                  <div className="col-lg-8">
                    <input
                      type="date"
                      style={inputStyle}
                      name="buyDateImpact"
                      id="buyDateImpact"
                      value={buyDateImpact}
                      onChange={(e) => {
                        setBuyDateImpact(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Proto No:</label>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="protoNoImpact"
                      id="protoNoImpact"
                      value={protoNoImpact}
                      onChange={(e) => {
                        setProtoNoImpact(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Set Code:</label>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="setCodeImpact"
                      id="setCodeImpact"
                      value={setCodeImpact}
                      onChange={(e) => {
                        setSetCodeImpact(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Item Number:</label>
                  <div className="col-lg-8">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      name="itemNumberImpact"
                      id="itemNumberImpact"
                      value={itemNumberImpact}
                      onChange={(e) => {
                        setItemNumberImpact(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">
                    Destination Place:
                  </label>
                  <div className="col-lg-8">
                    <input
                      style={inputStyle}
                      autocomplete="off"
                      className="col-lg-12"
                      // placeholder="Enter Remarks"
                      value={destinationPlaceImpact}
                      onChange={(e) => {
                        setDestinationPlaceImpact(e.target.value);
                      }}
                      name="destinationPlace"
                      id="destinationPlace"
                    ></input>
                  </div>
                </div>
              </div>
            </div>
            <div className="form-group col-md-3 text-left">
              <div className="col-lg-12">
                <button className="btn btn-primary" onClick={impactSizeList}>
                  <i className="fa fa-bolt"> </i> Impact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {rowData.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Detail List"}
                icons={tableIcons}
                data={rowData}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  overflowX: "auto",
                  textOverflow: "ellipsis",
                }}
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,

                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",

                    height: 10,
                    width: 10,
                    fontSize: "11px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    // textTransform: "uppercase",
                  },
                  cellStyle: {
                    //  backgroundColor: "#05AABE",
                    //  color: "#fff",
                    height: 25,
                    width: 5,
                    padding: 2,
                    textAlign: "center",
                  },
                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },
                  width: "600px",
                  maxBodyHeight: "400px",
                  minBodyHeight: "400px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                  tableLayout: "fixed",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <div>
            <div
              className="card-body"
              style={{
                backgroundColor: "#EBD8C8",
                paddingTop: "10px",
                marginTop: "4px",
                paddingBottom: "1px",
              }}
            >
              <div className="row col-md-12">
                <div className="col-md-2"></div>
                <div className="col-md-1 text-left font-weight-bold text-primary">
                  <label className="control-label">Total:</label>
                </div>
                <div className="col-md-1 text-left font-weight-bold">
                  <label className="control-label">{TotalCarton}</label>
                </div>
                <div
                  className="col-md-2 text-left font-weight-bold"
                  style={{ marginLeft: "25px" }}
                >
                  <label className="control-label">{TotalPcs}</label>
                </div>
                <div className="col-md-3 text-left font-weight-bold">
                  <label className="control-label">{TotalCbm}</label>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={postAllData}
                      disabled={rowData.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default PoTransferOrderCreate;
