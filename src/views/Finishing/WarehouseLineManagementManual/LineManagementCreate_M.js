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
import { Button, Modal } from "react-bootstrap";
import * as Yup from "yup";
import $ from "jquery";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import { forEach } from "lodash";

function LineManagementCreate_M() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
    fontSize: "18px",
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
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);

  const [data, setData] = useState([]);

  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });

  const [warehouseLineCapacity, setWarehouseLineCapacity] = useState(0);
  const [warehouseLineTotal, setWarehouseLineTotal] = useState(0);

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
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
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [challanData, setChallanData] = useState([]);
  const [challanData1, setChallanData1] = useState([]);

  const [challanNo, setChallanNo] = useState(0);
  const [challanLastNo, setChallanLastNo] = useState(0);

  // const [companyFindOption, setCompanyFindOption] = useState([]);
  // const [selectedFindCompany, setSelectedFindCompany] = useState({
  //   label: "",
  //   value: "",
  // });

  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [selectedSalesContact, setSelectedSalesContact] = useState("");
  const [totalAvailableCtnQty, setTotalAvailableCtnQty] = useState(0);
  const [totalDeliveryCtnQty, setTotalDeliveryCtnQty] = useState(0);
  const [totalAvailablePcsQty, setTotalAvailablePcsQty] = useState(0);
  const [totalDeliveryPcsQty, setTotalDeliveryPcsQty] = useState(0);
  const [totalAvailableCBM, setTotalAvailableCBM] = useState(0);
  const [totalDeliveryCBM, setTotalDeliveryCBM] = useState(0);
  const [lineAvailableCBM, setLineAvailableCBM] = useState(0);

  const [companyFindOption, setCompanyFindOption] = useState([]);
  const [selectedFindCompany, setSelectedFindCompany] = useState({
    label: "",
    value: "",
  });

  const [warehouseOption, setWarehouseOption] = useState([]);
  const [selectedWarehouse, setSelectedWarehouse] = useState({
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

  const [selectedTransferLine, setSelectedTransferLine] = useState({
    label: "",
    value: "",
    code: "",
    quantity: "",
    usedquantity: "",
    availablequantity: "",
  });

  const [totalChallanDeliveryCtnQty, setTotalChallanDeliveryCtnQty] =
    useState(0);
  const [totalChallanDeliveryPcsQty, setTotalChallanDeliveryPcsQty] =
    useState(0);
  const [totalChallanDeliveryCBM, setTotalChallanDeliveryCBM] = useState(0);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("LineManagementManual");
    // if (reloadCount < 1) {
    //   localStorage.setItem("LineManagementManual", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("LineManagementManual");
    // }

    loadBuyer();
    loadCompany();
  }, []);

  const getLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    setSelectedTransferLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    instance
      .post(
        `WarehouseStockReceived/get_wh_line_capacity/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        let vArray = res.data.res;
        debugger;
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

            setSelectedTransferLine({
              label: "",
              value: "",
              quantity: "",
              usedquantity: "",
              availablequantity: "",
            });

            setLineAvailableCBM(e.availablequantity);
          } else if (e.value == 164) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });

            setSelectedTransferLine({
              label: "",
              value: "",
              quantity: "",
              usedquantity: "",
              availablequantity: "",
            });
            setLineAvailableCBM(e.availablequantity);
          }
        });
      });
  };

  const loadCompany = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse/${encodeURIComponent("0")}`)
      .then((res) => {
        setWarehouseOption(res.data.res);
      });
  };

  // const loadCompany = () => {
  //   return instance.post(`Common/GetDropDownCompany`).then((res) => {
  //     setCompanyFindOption(res.data.res);
  //   });
  // };

  const loadWarehouseLine = (companyId) => {
    return instance
      .post(
        `WarehouseStockReceived/get_warehouse_line/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => setWarehouseLine(res.data.res));
  };

  // useEffect(() => {}, []);

  const resetForm = (e) => {
    // setSelectedWarehouseStack({ label: "", value: "" });
  };

  const loadBuyer = () => {
    instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(
        `CustomInformation/GetFinWarehouseSeasonByBuyer/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `Challan/GetFinWarehouseStyle/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, poNo) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = poNo ? poNo : 0;

    instance
      .post(
        `Challan/GetFinWarehousePo/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const getChallanData = () => {
    if (
      selectedWarehouse.label &&
      selectedLine.label &&
      selectedBuyer.label &&
      // selectedSeason.label &&
      selectedStyle.label
    ) {
      var buyerId = selectedBuyer.value;
      var seasonId = selectedSeason.value ? selectedSeason.value : 0;
      var styleId = selectedStyle.value ? selectedStyle.value : 0;
      var po = selectedPo.label ? selectedPo.label : 0;
      var warehoureId = selectedWarehouse.value;
      var lineId = selectedLine.value;

      setData([]);
      instance
        .post(
          `WarehouseStockReceived/get_challan_list_for_sending_Line_Management/${buyerId}/${seasonId}/${styleId}/${po}/${warehoureId}/${lineId}`
        )
        .then((res) => {
          debugger;
          var Result = JSON.parse(res.data.res);
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            loadWarehouseLine(selectedFindCompany.value);
            if (challanData.length > 0) {
              challanData.forEach((data) => {
                // var detailsId = data.WarehouseStockDetailsId;
                var companyId = data.CompanyId;
                var buyerId = data.BuyerId;
                var seasonId = data.SeasonId;
                var styleId = data.StyleId;
                var po = data.Po;
                var color = data.Color;
                var size = data.Size;
                var challanStatus = data.ChallanStatus;

                Result.map((item) => {
                  var CompanyId = item.CompanyId;
                  var BuyerId = item.BuyerId;
                  var SeasonId = item.SeasonId;
                  var StyleId = item.StyleId;
                  var Po = item.Po;
                  var Color = item.Color;
                  var Size = item.Size;
                  var ChallanStatus = item.ChallanStatus;
                  // item.WarehouseStockDetailsId === detailsId
                  if (
                    companyId === CompanyId &&
                    buyerId === BuyerId &&
                    seasonId === SeasonId &&
                    styleId === StyleId &&
                    po === Po &&
                    color === Color &&
                    size === Size &&
                    challanStatus === ChallanStatus
                  ) {
                    let index = Result.indexOf(item);
                    Result.splice(index, 1);
                  }
                });
              });

              if (Result.length > 0) {
                setData(Result);

                Result.map((e) => {});
              } else {
                setData(Result);
                toast.error(`Data not found!!!`);
              }
            } else {
              setData(Result);
            }

            // setIsSubmitDisabled(false);
            // setTotalDisplay(true);
          }
        });
    } else {
      debugger;
      toast.error(`Please Select All Required Fields!!!`);
      console.log("abc");
      // alert("Please Select All Required Fields!!!");
    }
  };

  const resetDropdown = (e) => {
    setSelectedWarehouse({ value: "", label: "" });
    setSelectedWarehouseLine({ value: "", label: "" });
    setSelectedBuyer({ value: "", label: "" });
    setSeasonOption([]);
    setSelectedSeason({ value: "", label: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setPoOption([]);
    setSelectedPo({ value: "", label: "" });
    setData([]);
    setSelectedLine({
      label: "",
      value: "",
      code: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    setLineOption([]);
  };

  const resetChallanFindGrid = (e) => {
    setLineOption([]);
    setData([]);
    resetDropdown();
    setTotalAvailableCtnQty(0);
    setTotalDeliveryCtnQty(0);
    setTotalAvailablePcsQty(0);
    setTotalDeliveryPcsQty(0);
    setTotalAvailableCBM(0);
    setTotalDeliveryCBM(0);
    setSelectedTransferLine({
      label: "",
      value: "",
      code: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
    setSelectedLine({
      label: "",
      value: "",
      code: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });

    setSelectedWarehouseLine({ value: "", label: "" });
    setWarehouseLine([]);
    loadCompany();
    loadBuyer();
  };

  const PostData = () => {
    debugger;

    var DetailArray = [];

    if (parseInt(selectedTransferLine.value) != parseInt(selectedLine.value)) {
      if (lineAvailableCBM > 0) {
        data.forEach((elem) => {
          if (elem.tableData.checked == true) {
            DetailArray.push({
              id: elem.Id,
              fglineid: 0,
              fglinename: "",
              stack: null,
              location: null,
              fglineqrcode: null,
              stickerqrcode: "",
              active: 1,
              companyid: 0,
              buyerId: 0,
              seasonId: 0,
              styleName: "",
              po: "",
              color: "",
              size: "",
              CartonQty: 0,
              CBM: 0,
              userid: globalValue.userid,
              adloginid: globalValue.adloginid,
            });
          }
        });

        var masterData = {};
        if (DetailArray.length > 0) {
          masterData.id = 0;
          masterData.fglineid = parseInt(selectedTransferLine.value);
          masterData.fglinename = selectedTransferLine.label;
          masterData.isCheck = 1;
          masterData.detailData = DetailArray;

          const master = { ...masterData, ...globalValue };

          instance
            .post(
              "WarehouseStockReceived/CreateUpdateLineManagementData",
              JSON.stringify(master)
            )
            .then((res) => {
              debugger;
              var lineManagementId = res.data.res;

              if (parseInt(lineManagementId) > 0) {
                resetChallanFindGrid();
                toast.success(`Successfully Saved`);
                setTimeout(function () {
                  resetForm();
                }, 1200);
              } else {
                toast.error(`Data not saved!!!`);
              }
            });
        } else {
          toast.error(`No Data Selected...!`);
        }
      } else {
        toast.error(`Availabe CBM is Less Than Zero...!`);
      }
    } else {
      toast.error(`Please select different transfer line`);
    }
  };

  var columns = [
    {
      title: "ID",
      field: "Id",
    },
    {
      title: "Warehouse",
      field: "CompanyName",
    },
    {
      title: "Line",
      field: "LineName",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    {
      title: "Style",
      field: "StyleName",
    },
    {
      title: "Po",
      field: "PO",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "CBM",
      field: "CBM",
    },
    {
      title: "QRCode",
      field: "StickerQRCode",
    },
    {
      title: "CARTON QTY",
      field: "TotalCtnQty",
    },
  ];

  const handleSelectChange = (row) => {
    debugger;
    if (row.length > 0) {
      setIsSubmitDisabled(false);

      var vTotalAvailableCtnQty = 0;
      var vTotalDeliveryCtnQty = 0;
      // var vTotalAvailablePcsQty = 0;
      // var vTotalDeliveryPcsQty = 0;
      var vTotalAvailableCBM = 0;
      var vTotalDeliveryCBM = 0;

      var vWarehouseLineTotal = 0;
      var vWarehouseDeliveryLineTotal = 0;

      //Challan summation calculation
      row.map((e) => {
        setLineAvailableCBM(
          warehouseLineCapacity -
            (warehouseLineTotal + (vTotalDeliveryCBM + parseFloat(e.CBM)))
        );
        vTotalAvailableCtnQty =
          parseInt(vTotalAvailableCtnQty) +
          (parseInt(e.AvailableCtnQty) - parseInt(e.TotalCtnQty));
        vTotalDeliveryCtnQty =
          parseInt(vTotalDeliveryCtnQty) + parseInt(e.TotalCtnQty);

        // vTotalAvailablePcsQty =
        //   parseInt(vTotalAvailablePcsQty) + parseInt(e.AvailablePcsQty);
        // vTotalDeliveryPcsQty =
        //   parseInt(vTotalDeliveryPcsQty) + parseInt(e.DeliveryPcsQty);

        vTotalAvailableCBM =
          parseFloat(vTotalAvailableCBM) + parseFloat(e.quantity);
        vTotalDeliveryCBM = parseFloat(vTotalDeliveryCBM) + parseFloat(e.CBM);
      });

      setTotalAvailableCtnQty(parseInt(vTotalAvailableCtnQty));
      setTotalDeliveryCtnQty(vTotalDeliveryCtnQty);

      // setTotalAvailablePcsQty(vTotalAvailablePcsQty);
      // setTotalDeliveryPcsQty(vTotalDeliveryPcsQty);

      setTotalAvailableCBM(parseFloat(vTotalAvailableCBM).toFixed(3));
      setTotalDeliveryCBM(parseFloat(vTotalDeliveryCBM).toFixed(3));
    } else {
      setIsSubmitDisabled(true);
      setTotalAvailableCtnQty(0);
      setTotalDeliveryCtnQty(0);
      setTotalAvailablePcsQty(0);
      setTotalDeliveryPcsQty(0);
      setTotalAvailableCBM(0);
      setTotalDeliveryCBM(0);
    }
  };

  return (
    <>
      <div className="container-fluid mw-100">
        <ToastLoad />
        <div
          className=""
          // id="polistInfoId"
          // className="collapse show"
          // role="tabpanel"
          // aria-labelledby="poListInfo"
          // data-parent="#poList"
          style={{
            height: "1000px",
          }}
        >
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Warehouse:</label>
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
                          options={warehouseOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedWarehouse({
                              label: e.label,
                              value: e.value,
                            });
                            getLineCapacity(e.value);
                          }}
                          value={{
                            value: selectedWarehouse.value,
                            label: selectedWarehouse.label,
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
                            debugger;
                            onChange(e.label);
                            setSelectedLine({
                              label: e.label,
                              value: e.value,
                              code: e.code,
                              quantity: e.quantity,
                              usedquantity: e.usedquantity,
                              availablequantity: e.availablequantity,
                            });
                            setLineAvailableCBM(
                              parseFloat(e.availablequantity)
                            );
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
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeBuyer(e.value);
                            setSelectedSeason({ label: "", value: "" });
                            setSelectedStyle({ label: "", value: "" });
                            setSelectedPo({ label: "", value: "" });
                            setStyleOption([]);
                            setPoOption([]);
                            // loadStyle(e.value, 0, 0);
                            // loadPo(e.value, 0, 0, 0);
                            setData([]);
                            loadStyle(e.value, 0, 0);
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
                    <label className="col-md-4 control-label">Season:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setSelectedStyle({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setStyleOption([]);
                              setPoOption([]);
                              loadStyle(selectedBuyer.value, e.value, 0);
                              // loadPo(selectedBuyer.value, e.value, 0, 0);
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
                              //setPoOption([]),
                              //setSelectedPo({ label: "", value: "" }),
                              //handleChangeStyle(selectedBuyer.value,selectedSeason.value,val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedPo({ label: "", value: "" }),
                              setPoOption([]),
                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )

                              // setColorOption([]),
                              // setSelectedColor({ label: "", value: "" })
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
                  <div className="col-lg-8">
                    <Controller
                      render={({ onChange, value, name }) => (
                        <Select
                          // cacheOptions
                          // defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={poOption ? poOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedPo({
                                label: val.label,
                                value: val.label,
                              })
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
                            value: selectedPo.label,
                          }}
                        />
                      )}
                      name="pojhggnbNo"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              {/* <div className="form-group col-md-3"></div>
            <div className="form-group col-md-3"></div>
            <div className="form-group col-md-3"></div> */}

              <div
                className="form-group col-md-6"
                style={{ paddingLeft: "120px" }}
              >
                <div className="row">
                  <div className="col-md-12 text-right">
                    <Button
                      onClick={getChallanData}
                      style={{ borderRadius: "4px" }}
                    >
                      Find
                    </Button>
                    <Button
                      variant="danger"
                      onClick={resetDropdown}
                      style={{
                        paddingRight: "10px",
                        borderRadius: "4px",
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      variant="btn btn-info"
                      onClick={backToList}
                      style={{ borderRadius: "4px" }}
                    >
                      Back
                    </Button>
                  </div>
                  {/* <div className="col-lg-3 text-right">
                 
                </div>
                <div className="col-lg-3 text-right">
                
                </div> */}
                </div>
              </div>
            </div>
          </div>

          {data.length > 0 && (
            <div>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <MaterialTable
                    // title="Add To Challan"
                    onSelectionChange={handleSelectChange}
                    columns={columns}
                    data={data}
                    icons={tableIcons}
                    // options={{
                    //   paging: false,
                    //   headerStyle: {
                    //     position: "sticky",
                    //     top: "0",
                    //     backgroundColor: "#066791",
                    //     color: "#fff",
                    //     fontSize: "10px",
                    //   },
                    //   maxBodyHeight: "500px",

                    //   selection: true,
                    // }}
                    style={{
                      whiteSpace: "pre",
                      overflowY: "auto",
                      overflowX: "scroll",
                      textOverflow: "ellipsis",
                    }}
                    options={{
                      selection: true,
                      showTitle: false,
                      toolbar: true,
                      search: true,
                      paging: false,
                      headerStyle: {
                        top: "0",
                        backgroundColor: "gray",
                        color: "#fff",
                        // <--- ADD THIS AND IT WILL WORK
                        height: 8,
                        fontSize: "13px",
                        overflow: "hidden",
                        position: "sticky",
                        textTransform: "upperCase",
                      },
                      cellStyle: {
                        backgroundColor: "#05AABE",
                        color: "#fff",
                        height: "15px",
                        padding: "1px",
                        paddingLeft: "5px",
                        textAlign: "left",
                      },
                      rowStyle: {
                        fontSize: "12px",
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
                </Grid>
              </Grid>
              <br></br>
              <div>
                <div className="form-row">
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Transfer Line:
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
                              options={lineOption}
                              onChange={(e) => {
                                onChange(e.label);
                                debugger;
                                setSelectedTransferLine({
                                  label: e.label,
                                  value: e.value,
                                  code: e.code,
                                  quantity: e.quantity,
                                  usedquantity: e.usedquantity,
                                  availablequantity: e.availablequantity,
                                });
                                setLineAvailableCBM(
                                  parseFloat(e.availablequantity)
                                );
                                setWarehouseLineCapacity(
                                  parseFloat(e.quantity)
                                );
                                setWarehouseLineTotal(
                                  parseFloat(e.usedquantity)
                                );
                              }}
                              value={{
                                value: selectedTransferLine.value,
                                label: selectedTransferLine.label,
                              }}
                            />
                          )}
                          name="buyer"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          W.H Line:
                        </label>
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
                                    zIndex: 1,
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
                                    }),
                                    getLineCapacity(
                                      selectedFindCompany.value,
                                      val.value
                                    )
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
                  </div> */}
                </div>

                {selectedTransferLine.value > 0 && (
                  <div
                    className="form-row"
                    style={{
                      backgroundColor: "rgb(44 129 55)",
                      paddingTop: "10px",
                      // color: "white",
                      marginLeft: "2px",
                      marginRight: "2px",
                    }}
                  >
                    <div className="form-group col-md-9">
                      <div className="row">
                        <div className="col-lg-3">
                          <label
                            className="control-label"
                            style={{
                              color: "#F7F551",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            Line Capacity :{" "}
                            {` ${warehouseLineCapacity?.toFixed(3)} CBM`}
                          </label>
                        </div>
                        <div className="col-lg-3">
                          <label
                            className="control-label"
                            style={{
                              color: "#F7F551",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            Line Total :{" "}
                            {` ${warehouseLineTotal.toFixed(3)} CBM`}
                          </label>
                        </div>
                        <div className="col-lg-2">
                          <label
                            className="control-label"
                            style={{
                              color: "#F7F551",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            Ctn Qty:{totalDeliveryCtnQty}
                          </label>
                        </div>
                        {/* <div className="col-lg-2">
                          <label
                            className="control-label"
                            style={{
                              color: "#F7F551",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            Pcs Qty:{totalDeliveryPcsQty}
                          </label>
                        </div> */}
                        <div className="col-lg-2">
                          <label
                            className="control-label"
                            style={{
                              color: "#F7F551",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            CBM:{totalDeliveryCBM}
                          </label>
                        </div>
                        {/* <div className="col-lg-2">
                <label
                  className="control-label"
                  style={{
                    color: "white",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  Available Ctn Qty:{totalAvailableCtnQty}
                </label>
              </div>

              <div className="col-lg-2">
                <label
                  className="control-label"
                  style={{
                    color: "white",
                    fontSize: "15px",
                    fontWeight: "700",
                  }}
                >
                  Available Pcs Qty:{totalAvailablePcsQty}
                </label>
              </div> */}

                        <div className="col-lg-3">
                          <label
                            className="control-label"
                            style={{
                              color: "white",
                              fontSize: "15px",
                              fontWeight: "700",
                            }}
                          >
                            Line Available :
                            {` ${parseFloat(lineAvailableCBM).toFixed(3)} CBM`}
                            {/* Available CBM:{totalAvailableCBM} */}
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div
                        className="pull-right"
                        style={{ marginRight: "1.5em" }}
                      >
                        <button
                          className="btn btn-primary"
                          onClick={PostData}
                          disabled={isSubmitDisabled}
                        >
                          {" "}
                          <i className="fa fa-floppy-o "></i>
                          SUBMIT
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={resetChallanFindGrid}
                        >
                          <i className="fa fa-repeat "> </i> Reset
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
                )}
              </div>

              {/* <div>
                <div className="form-row justify-content-end">
                  <div className="form-group col-md-4 justify-content-end">
                    <div className="pull-right" style={{ marginRight: "1.5em" }}>
                      <button
                        className="btn btn-primary"
                        onClick={AddToChalan}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        Add To Challan
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetChallanFindGrid}
                      >
                        <i className="fa fa-repeat "> </i> Reset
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
              </div> */}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default LineManagementCreate_M;
