import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import { round } from "lodash";
import makeAnimated from "react-select/animated";
import {
  BulkDataToStringFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import $ from "jquery";

function EditWarehouseOpeningStock() {
  const history = useHistory();
  const { Id } = useParams();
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

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      // resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
      resolver: yupResolver({ stripUnknown: true, abortEarly: false }),
    }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const [masterId, setMasterId] = useState(null);
  const globalValue = useContext(GlobalValue);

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
  const [protoNoImpact, setProtoNoImpact] = useState("");
  const [itemNumberImpact, setItemNumberImpact] = useState("");
  const [destinationPlaceImpact, setDestinationPlaceImpact] = useState("");
  const [setCodeImpact, setSetCodeImpact] = useState("");
  const [shipDateImpact, setShipDateImpact] = useState("");
  const [buyDateImpact, setBuyDateImpact] = useState("");

  const [TotalCarton, setTotalCartion] = useState(0);
  const [TotalPcs, setTotalPCs] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);

  useEffect(() => {
    loadMeasurement();
     loadWarehouseLine();
    masterById(Id);
  }, [Id]);

  const masterById = (Id) => {
    return instance
      .post(`openingStock/get_warehouse_opening_stock_by_id/${
        encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        if (result !== null) {
          setMasterId(result[0].OpeningStockMasterId);
          setSelectedCompany({
            label: result[0].CompanyName,
            value: result[0].CompanyId,
          });
          setSelectedBuyer({
            label: result[0].BuyerName,
            value: result[0].BuyerId,
          });
          setSelectedSeason({
            label: result[0].SeasonName,
            value: result[0].Seasonid,
          });
          setStyle(result[0].Style);
          setColorName(result[0].Color);
          setPoNo(result[0].Po);
          setSelectedWarehouseLine({
            label: result[0].WhStorageLine,
            value: result[0].WareHouseLineId,
          });
          setRemarks(result[0].Remarks);
          setRowData(result[0].details);
          setTotalCartion(result[0].detailsTotalQty[0].totalcarton);
          setTotalPCs(result[0].detailsTotalQty[0].TotalPcsQty);
          setTotalCbm(result[0].detailsTotalQty[0].totalcbm);
          loadWarehouseLine(result[0].CompanyId);
        }
      });
  };

  var columns = [
    {
      title: "Size",
      field: "size",
      width: "8%",
    },
    {
      title: "Type",
      field: "assort_or_solid",
      width: "6%",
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

              setRowData((rowData) => [...rowData]);
            }}
          />
        );
      },
    },
    {
      title: "PCB",
      field: "pcspercarton",
      width: "4%",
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
      title: "Loose Ctn",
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
      width: "5%",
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
      width: "8%",
      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="shipDate"
            id="shipDate"
            // defaultValue={props.shipDate}
            value={props.shipDate}
            onChange={(e) => {
              // setShipDate(e.target.value);
              props.shipDate = e.target.value;
              setRowData((rowData) => [...rowData]);
            }}
            ref={register}
          />
        );
      },
    },
    {
      title: "Buy Date",
      field: "buyDate",
      width: "8%",
      render: (props, olddata) => {
        return (
          <input
            type="date"
            style={inputStyle}
            name="buyDate"
            id="buyDate"
            value={props.buyDate}
            // defaultValue={props.buyDate}
            onChange={(e) => {
              props.buyDate = e.target.value;
              setRowData((rowData) => [...rowData]);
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
            // defaultValue={props.protoNo}
            value={props.protoNo}
            onChange={(e) => {
              props.protoNo = e.target.value;
              setRowData((rowData) => [...rowData]);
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
            // defaultValue={props.setCode}
            value={props.setCode}
            onChange={(e) => {
              props.setCode = e.target.value;
              setRowData((rowData) => [...rowData]);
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
            // defaultValue={props.destinationPlace}
            value={props.destinationPlace}
            onChange={(e) => {
              props.destinationPlace = e.target.value;
              setRowData((rowData) => [...rowData]);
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
            // defaultValue={props.itemNumber}
            value={props.itemNumber}
            onChange={(e) => {
              props.itemNumber = e.target.value;
              setRowData((rowData) => [...rowData]);
            }}
            ref={register}
          />
        );
      },
    },
  ];

  const loadMeasurement = () => {
    setCartonMeasurementOption([]);
    setSelectedCartonMeasurement({ label: "", value: "" });

    return instance
      .post(`PolyPackCommon/get_fin_packing_measurement`)
      .then((res) => setCartonMeasurementOption(res.data.res));
  };

  // const loadWarehouseLine = () => {
  //   return instance
  //     .post(`WarehouseStockReceived/get_warehouse_line`)
  //     .then((res) => setWarehouseLine(res.data.res));
  // };

  const loadWarehouseLine = (companyid) => {
    debugger
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyid)}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  const calculateCBM = (cbm, totalCarton) => {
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
    return totalCBM.toFixed(3);
  };

  const impactSizeList = () => {
    var a = 0;
    rowData.forEach((element) => {
      element.shipDate =
        shipDateImpact == null || shipDateImpact == ""
          ? element.shipDate
          : shipDateImpact;
      element.buyDate =
        buyDateImpact == null || buyDateImpact == ""
          ? element.buyDate
          : buyDateImpact;
      element.protoNo =
        protoNoImpact == null || protoNoImpact == ""
          ? element.protoNo
          : protoNoImpact;
      element.setCode =
        setCodeImpact == null || setCodeImpact == ""
          ? element.setCode
          : setCodeImpact;
      element.destinationPlace =
        destinationPlaceImpact == null || destinationPlaceImpact == ""
          ? element.destinationPlace
          : destinationPlaceImpact;
      element.itemNumber =
        itemNumberImpact == null || itemNumberImpact == ""
          ? element.itemNumber
          : itemNumberImpact;
    });

    setRowData((rowData) => [...rowData]);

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

  const postAllData = () => {
    debugger;
    if (
      selectedCompany.value &&
      selectedBuyer.value &&
      selectedSeason.value &&
      style &&
      colorName &&
      selectedWarehouseLine.value &&
      poNo
    ) {
      instance
        .post(
          "openingStock/AddUpdateWarehouseOpeningStockMaster",
          JSON.stringify({
            id: masterId,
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
            rowData.forEach((elecment) => {
              if(elecment.totalcarton>0 || elecment.loosecarton>0){
              instance
                .post(
                  "openingStock/AddUpdateWarehouseOpeningStockDetails",
                  JSON.stringify({
                    id: elecment.OpeningStockDetailsId,
                    openingstockmasterid: elecment.OpeningStockMasterId,
                    size: elecment.sizeId,
                    totalcarton: elecment.totalcarton==""?0:elecment.totalcarton,
                    pcspercarton: elecment.pcspercarton==""?0:elecment.pcspercarton,
                    totalpcsqty: elecment.totalpcsqty==""?0:elecment.totalpcsqty,
                    cbmid: elecment.cbmid==""?0:elecment.cbmid,
                    totalcbm: elecment.totalcbm==""?0:elecment.totalcbm,
                    stack: elecment.stack==""?'0':elecment.stack,
                    assort_or_solid: elecment.assort_or_solid?elecment.assort_or_solid:'0',
                    shipdate: elecment.shipDate?elecment.shipDate:'0',
                    buydate: elecment.buyDate?elecment.buyDate:'0',
                    setcode: elecment.setCode?elecment.setCode:'0',
                    destinationplace: elecment.destinationPlace?elecment.destinationPlace:'0',
                    protono: elecment.protoNo?elecment.protoNo:'0',
                    itemnumber: elecment.itemNumber?elecment.itemNumber:'0',
                    active: 1,
                    loosecarton: parseInt(elecment.loosecarton?elecment.loosecarton:0),
                     
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  })
                )
                .then((res) => {});
              }
            });
          }

          toast.success(`Successfully Updated`);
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
                    <label className="control-label">Company:</label>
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
                            setSelectedCompany({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedCompany.value,
                            label: selectedCompany.label,
                          }}
                          isDisabled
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

                            // handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBuyer.value,
                            label: selectedBuyer.label,
                          }}
                          isDisabled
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

                              // handleChangeSeason(e.value, "0");
                              // loadSize(e.value, "0");
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            isDisabled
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
                        readOnly
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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
                  fontSize: "12px",
                  overflow: "hidden",
                  textAlign: "center",
                  position: "sticky",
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
                minBodyHeight: "150px",
                overflowY: "inherit",
                overflowX: "inherit",
                actionsColumnIndex: -1,
                addRowPosition: "first",
                tableLayout: "fixed",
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
              <div className="col-md-1"></div>
              <div className="col-md-1 text-left font-weight-bold text-primary">
                <label className="control-label">Total:</label>
              </div>
              <div className="col-md-1 text-left font-weight-bold">
                <label className="control-label">{TotalCarton}</label>
              </div>
              <div className="col-md-2 text-left font-weight-bold">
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
                  <button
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
    </>
  );
}
export default EditWarehouseOpeningStock;
