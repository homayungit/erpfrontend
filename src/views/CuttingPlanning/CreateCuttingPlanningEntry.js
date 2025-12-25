import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
// require("./styles2.css");
import $ from "jquery";
import TextareaAutosize from "@material-ui/core/TextareaAutosize";

function CreateCuttingPlanningEntry() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const [pcdDateData, setPcdDateData] = useState(null);
  const [shipdateData, setShipdateData] = useState(null);
  const [buyDate, setBuyDate] = useState(null);
  const [protoNo, setProtoNo] = useState(null);
  const [setCode, setSetCode] = useState(null);
  const [destinationPlace, setDestinationPlace] = useState(null);
  const [deliveryPlace, setDeliveryPlace] = useState(null);
  const [itemNumber, setItemNumber] = useState(null);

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
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [masterId, setMasterId] = useState(null);

  const globalValue = useContext(GlobalValue);

  const [totalOrderQty, setTotalOrderQty] = useState();

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isShow, setIsShow] = useState(false);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });

  const handleChangeStyle = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const handleChangeOperation = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;

    return instance
      .post(
        `ppc_linewise_output/get_order_po/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setPOOption(res.data.res);
      });
  };

  const [poOption, setPOOption] = useState();
  const [selectedPO, setSelectedPO] = useState({ label: "", value: "" });

  const handleChangePo = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    return instance
      .post(
        `ppc_linewise_output/get_order_po_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(operation)}/${encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [date, setDate] = useState(null);

  const [data, setData] = useState([]);

  const loadBuyerOptions = () => {
    return instance
      .post(
        `Planning_unit/get_buyer_by_incharge/${encodeURIComponent(
          globalValue.userid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  useEffect(() => {
    loadBuyerOptions();
    getLine();
  }, []);

  debugger;
  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  const handleChangeSeason = (season) => {
    var buyer = selectedBuyer.value;
    var season = season;

    return instance
      .post(
        `Common/getStyleBuyerSeason/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const [lineOption, setLineOption] = useState();
  const [selectedLine, setSelectedLine] = useState({ label: "", value: "" });

  const getLine = () => {
    return instance
      .post(`Common/GetDropDownLine`)
      .then((res) => setLineOption(res.data.res));
  };

  const loadSizeList = () => {
    setIsShow(false);
    debugger;
    if (checkMasterData()) {
      var buyerid = selectedBuyer.value;
      var seasonid = selectedSeason.value;
      var style = selectedStyle.value;
      var operation = selectedOperation.label;
      var po =
        selectedPO.label == "" || selectedPO.label == undefined
          ? 0
          : selectedPO.label;
      var color =
        selectedColor.label == "" || selectedColor.label == undefined
          ? 0
          : selectedColor.label;

      return instance
        .post(
          `ProductCuttingPlan/get_product_cutting_plan/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            style
          )}/${encodeURIComponent(operation)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          debugger;
          var result = JSON.parse(res.data.res);
          if (result == null) {
            toast.error("No data found...!");
          } else {
            setData(result);
          }
        });
    } else {
      toast.warn("Please select all the required fields");
    }
  };

  const checkMasterData = () => {
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedOperation.value
      // selectedPO.label &&
      // selectedColor.label
    ) {
      return true;
    } else {
      return false;
    }
  };

  const impactSizeList = () => {
    if (shipdateData || pcdDateData) {
      debugger;
      var a = 0;
      data.forEach((element) => {
        // console.log(element);
        if (!element.status || element.status === 0) {
          if (element.tableData.checked === true) {
            a = a + 1;
            element.ShipDate = shipdateData ? shipdateData : element.ShipDate;
            element.PcdDate = pcdDateData ? pcdDateData : element.PcdDate;
            element.Line = selectedLine ? selectedLine.label : "";
            element.LineId = selectedLine ? selectedLine.value : 0;
            element.status = 1;

            element.BuyDate = buyDate ? buyDate : element.BuyDate;
            element.ProtoNo = protoNo ? protoNo : element.ProtoNo;
            element.SetCode = setCode ? setCode : element.SetCode;
            element.DestinationPlace = destinationPlace
              ? destinationPlace
              : element.DestinationPlace;
            element.DeliveryPlace = deliveryPlace
              ? deliveryPlace
              : element.DeliveryPlace;
            // element.ItemNumber = itemNumber ? itemNumber : element.ItemNumber;
          } else {
            element.ShipDate = element.ShipDate;
            element.PcdDate = element.PcdDate;
            element.Line = element.Line;
            element.LineId = selectedLine ? selectedLine.value : 0;
            element.status = 0;
            element.BuyDate = element.BuyDate;
            element.ProtoNo = element.ProtoNo;
            element.SetCode = element.SetCode;
            element.DestinationPlace = element.DestinationPlace;
            element.DeliveryPlace = element.DeliveryPlace;
            // element.ItemNumber = element.ItemNumber;
          }
        }
      });
      if (a === 0) {
        toast.error("Must select PO!!!");
      }
      setData([]);
      setData((prevMovies) => [...data]);
      setPcdDateData(null);
      setShipdateData(null);
      setBuyDate(null);
      setProtoNo(null);
      setSetCode(null);
      setDestinationPlace(null);
      setDeliveryPlace(null);
      setItemNumber(null);

      $("#pcdDate").val("");
      $("#shipDate").val("");
      $("#buyDate").val("");
      $("#protoNo").val("");
      $("#setCode").val("");
      $("#destinationPlace").val("");
      $("#deliveryPlace").val("");
      $("#itemNumber").val("");
      setSelectedLine({ label: "", value: "" });
    } else {
      toast.error("Please select PCD Date or Ship Date!!!");
    }
  };
  const onUpdate = (e) => {
    e.preventDefault();
    setIsShow(true);
    var finalarray = [];
    if (data.length > 0) {
      for (let index = 0; index < data.length; index++) {
        if (data[index].tableData.checked === true) {
          const element = data[index];
          element.BuyerId = selectedBuyer.value ? selectedBuyer.value : 0;
          element.BuyerName = selectedBuyer.label ? selectedBuyer.label : 0;
          element.SeasonId = selectedSeason.value ? selectedSeason.value : 0;
          element.SeasonName = selectedSeason.label ? selectedSeason.label : 0;
          element.StyleId = selectedStyle.value ? selectedStyle.value : 0;
          element.StyleName = selectedStyle.label ? selectedStyle.label : 0;
          element.OperationId = selectedOperation.value
            ? selectedOperation.value
            : 0;
          element.OperationName = selectedOperation.label
            ? selectedOperation.label
            : 0;
          var array = { ...element, ...globalValue };

          finalarray.push(array);
        }
      }

      if (finalarray.length > 0) {
        instance
          .post(
            "ProductCuttingPlan/update_cutting_plan_datass",
            JSON.stringify(finalarray)
          )
          .then((res) => {
            if (res.data.res === "Success") {
              toast.success("Update Successfully");
              resetForm();
              setIsShow(false);
            }
          })
          .catch((error) => console.log(error));
      }
    }
  };

  // const postAllData = () => {
  //   // if (shipdateData || pcdDateData) {
  //   debugger;
  //   data.forEach((element) => {
  //     ((element) => {
  //       debugger;
  //       if (element.tableData.checked === true) {
  //         //element.ShipDate= shipdateData?shipdateData:element.ShipDate;
  //         //element.PcdDate= pcdDateData?pcdDateData:element.PcdDate;
  //         var data = {
  //           id: element.ProductionOrderId,
  //           LineId: element.LineId === "" ? 0 : element.LineId,
  //           OrderQty: element.OrderQty,

  //           PcdDate: element.PcdDate ? element.PcdDate : null,
  //           ShipDate: element.ShipDate ? element.ShipDate : null,
  //           BuyDate: element.BuyDate,
  //           ProtoNo: element.ProtoNo,
  //           SetCode: element.SetCode,
  //           DestinationPlace: element.DestinationPlace,
  //           DeliveryPlace: element.DeliveryPlace,
  //           ItemNumber: element.ItemNumber,

  //           OldBuyDate: element.OldBuyDate,
  //           OldDeliveryPlace: element.OldDeliveryPlace,
  //           OldDestinationPlace: element.OldDestinationPlace,
  //           OldItemNumber: element.OldItemNumber,
  //           OldPcdDate: element.OldPcdDate,
  //           OldProtoNo: element.OldProtoNo,
  //           OldSetCode: element.OldSetCode,
  //           OldShipDate: element.OldShipDate,

  //           userid: globalValue.userid,
  //           adloginid: globalValue.adloginid,
  //         };
  //         // await instance
  //         //   .post(
  //         //     "ProductCuttingPlan/Product_Cutting_Plan_Insert",
  //         //     JSON.stringify(data)
  //         //   )
  //         //   .then((res) => {});

  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_jobs_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.error("Null Response");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_cutting_stock_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_cutting_stock_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_sewing_input_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_sewing_input_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_production_output_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_production_output_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_poly_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.error("product_cutting_plan_poly_Insert");
  //             // }
  //           });

  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_packing_list_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_packing_list_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_warehouse_stock_received_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success(
  //             //     "product_cutting_plan_warehouse_stock_received_Insert"
  //             //   );
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_warehouse_stock_inspection_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success(
  //             //     "product_cutting_plan_warehouse_stock_inspection_Insert"
  //             //   );
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_challan_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_challan_Insert");
  //             // }
  //           });

  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_packing_solid_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_packing_solid_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_solid_assort_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_solid_assort_Insert");
  //             // }
  //           });
  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_assort_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_assort_Insert");
  //             // }
  //           });

  //         instance
  //           .post(
  //             "ProductCuttingPlan/product_cutting_plan_order_Insert",
  //             JSON.stringify(data)
  //           )
  //           .then((res) => {
  //             // if (res.data.res == null) {
  //             //   toast.success("product_cutting_plan_order_Insert");
  //             // }
  //           });
  //       }
  //     })(element);
  //   });
  //   resetForm();
  //   toast.success("Successfully Updated !!!");

  //   // } else {
  //   //     toast.error("Please select PCD Date or Ship Date!!!")
  //   // }
  // };
  const handleSelectChange = (data) => {
    const sumOrderQty = data.reduce((total, item) => total + item.OrderQty, 0);
    setTotalOrderQty(sumOrderQty);
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    // {
    //     title: "ID" ,
    //     field: "ProductionOrderId",
    // },
    {
      title: "PO NO",
      field: "PoNo",
    },
    {
      title: "COLOR",
      field: "ColorName",
    },

    {
      title: "SIZE",
      field: "SizeName",
    },

    {
      title: "ORDER QTY",
      field: "OrderQty",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "PCD DATE",
      field: "PcdDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "PROTO NO",
      field: "ProtoNo",
    },
    {
      title: "SET CODE",
      field: "SetCode",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const resetForm = (e) => {
    setBuyerOption(null);
    setSelectedBuyer({ label: "", value: "" });

    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });

    setOperationValue(null);
    setSelectedOperation({ label: "", value: "" });

    setPOOption([]);
    setSelectedPO({ label: "", value: "" });

    setColorOption(null);
    setSelectedColor({ label: "", value: "" });

    setData([]);

    setPcdDateData(null);
    setShipdateData(null);

    setMasterId(null);

    loadBuyerOptions();

    setBuyDate(null);
    setProtoNo(null);
    setSetCode(null);
    setDestinationPlace(null);
    setDeliveryPlace(null);
    setItemNumber(null);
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
                            handleChangeBuyer(e.value);

                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });

                            setSeason(null);
                            setSelectedSeason({ label: "", value: "" });

                            setStyleOption(null);
                            setSelectedStyle({ label: "", value: "" });

                            setOperationValue(null);
                            setSelectedOperation({ label: "", value: "" });

                            setPOOption([]);
                            setSelectedPO({ label: "", value: "" });

                            setColorOption(null);
                            setSelectedColor({ label: "", value: "" });

                            setData([]);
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
                            options={season}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeSeason(e.value);

                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              setPOOption([]);
                              setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });

                              setData([]);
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
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="style"
                        render={({ onChange, value, label, name, ref }) => (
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
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });

                              handleChangeStyle(e.value);

                              setOperationValue(null);
                              setSelectedOperation({ label: "", value: "" });

                              setPOOption([]);
                              setSelectedPO({ label: "", value: "" });

                              setColorOption(null);
                              setSelectedColor({ label: "", value: "" });

                              setData([]);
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Operation:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="operation"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={operationValue ? operationValue : []}
                          onChange={(val) =>
                            onChange(
                              (val.label, val.value),
                              handleChangeOperation(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),

                              setPOOption([]),
                              setSelectedPO({ label: "", value: "" }),

                              setColorOption(null),
                              setSelectedColor({ label: "", value: "" }),

                              setData([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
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
                      name="pono"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            // Fixes the overlapping problem of the component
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
                              (val.label, val.value),
                              // handleChangeOperation(val.value),
                              handleChangePo(val.label),

                              setSelectedPO({
                                label: val.label,
                                value: val.value,
                              }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setData([])
                            )
                          }
                          value={{
                            label: selectedPO.label,
                            value: selectedPO.value,
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Color:</label>
                  </div>
                  <div className="col-lg-7">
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
                          getOptionValue={(e) => e.label}
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),
                              //   handleChangeColor(val.label),

                              setData([])
                            )
                          }
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.value : "",
                          }}
                        />
                      )}
                      // rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-5">
                <div className="row">
                  <div className="col-lg-7">
                    <button
                      className="btn btn-primary"
                      //disabled={data.length > 0}
                      onClick={loadSizeList}
                    >
                      <i className="fa fa-search"> </i> Find
                    </button>
                    <button className="btn btn-danger" onClick={resetForm}>
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {data.length > 0 ? (
              <div>
                <div
                  className="form-row"
                  style={{
                    background: "#b36c2f6b",
                    paddingTop: "18px",
                  }}
                >
                  <div className="form-row col-md-12">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">PCD Date: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            name="pcdDate"
                            id="pcdDate"
                            //defaultValue={fromdate}
                            value={pcdDateData}
                            onChange={(e) => {
                              setPcdDateData(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Ship Date: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            name="shipDate"
                            id="shipDate"
                            //defaultValue={fromdate}
                            value={shipdateData}
                            onChange={(e) => {
                              setShipdateData(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Buy Date: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="date"
                            style={inputStyle}
                            name="buyDate"
                            id="buyDate"
                            //defaultValue={fromdate}
                            value={buyDate}
                            onChange={(e) => {
                              setBuyDate(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Proto No: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="text"
                            style={inputStyle}
                            name="protoNo"
                            id="protoNo"
                            //defaultValue={fromdate}
                            value={protoNo}
                            onChange={(e) => {
                              setProtoNo(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form-row col-md-12">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Set Code: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="text"
                            style={inputStyle}
                            name="setCode"
                            id="setCode"
                            //defaultValue={fromdate}
                            value={setCode}
                            onChange={(e) => {
                              setSetCode(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-4 control-label">
                            Destination Place:
                          </label>
                          <div className="col-md-7">
                            <TextareaAutosize
                              autocomplete="off"
                              name="destinationPlace"
                              id="destinationPlace"
                              defaultValue={destinationPlace}
                              value={destinationPlace}
                              onChange={(e) => {
                                setDestinationPlace(e.target.value);
                              }}
                              aria-label="minimum height"
                              minRows={2}
                              style={{ width: "100%" }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="form-group col-md-3">
                      <div className="form-horizontal">
                        <div className="row form-group">
                          <label className="col-md-4 control-label">
                            Delivery Place:
                          </label>
                          <div className="col-md-7">
                            <TextareaAutosize
                              autocomplete="off"
                              name="deliveryPlace"
                              id="deliveryPlace"
                              defaultValue={deliveryPlace}
                              value={deliveryPlace}
                              onChange={(e) => {
                                setDeliveryPlace(e.target.value);
                              }}
                              aria-label="minimum height"
                              minRows={2}
                              style={{ width: "100%" }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          <label className="control-label">Item Number: </label>
                        </div>
                        <div className="col-lg-7">
                          <input
                            type="text"
                            style={inputStyle}
                            name="itemNumber"
                            id="itemNumber"
                            //defaultValue={fromdate}
                            value={itemNumber ? itemNumber : ""}
                            onChange={(e) => {
                              setItemNumber(e.target.value);
                            }}
                            ref={register}
                          />
                        </div>
                      </div>
                    </div> */}
                    <div className="form-group col-md-3 text-left">
                      <div className="col-lg-12">
                        <button
                          className="btn btn-primary"
                          onClick={impactSizeList}
                        >
                          <i className="fa fa-bolt"> </i> Impact
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* <div className="form-row col-md-12">
                    <div className="form-group col-md-12 text-right">
                      <div className="col-lg-12">
                        <button
                          className="btn btn-primary"
                          onClick={impactSizeList}
                        >
                          <i className="fa fa-bolt"> </i> Impact
                        </button>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {data.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "end",
                }}
              >
                <h3>
                  <strong>
                    Total Order Qty: {totalOrderQty ? totalOrderQty : 0}{" "}
                  </strong>{" "}
                </h3>
              </div>
              <MaterialTable
                title="Po List"
                // onChange={handleRowClick}
                onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                options={{
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#066791",
                    color: "#fff",
                    fontSize: "10px",
                  },
                  maxBodyHeight: "420px",
                  selection: true,
                }}
              />
            </Grid>
          </Grid>

          <div>
            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={onUpdate}
                    disabled={masterId}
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
      ) : null}
      {isShow ? (
        <>
          <LoaderBar />;
        </>
      ) : null}
    </>
  );
}
export default CreateCuttingPlanningEntry;
