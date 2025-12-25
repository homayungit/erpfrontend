import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import Grid from "@material-ui/core/Grid";

function LeftoverToFinishingTransferCreate() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [data1, setData1] = useState([]);
  const [inputDisabled, setInputDisabled] = useState(true);
  const [totalTakenQty, setTotalTakenQty] = useState(0);
  const [totalTakenQtyAddedList, setTotalTakenQtyAddedList] = useState(0);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [takenTypeOption, setTakenTypeOption] = useState([
    {
      label: "Without Poly",
      value: "Without Poly",
    },
    {
      label: "With Poly",
      value: "With Poly",
    },
  ]);
  const [selectedTakenType, setSelectedTakenType] = useState({
    label: "With Poly",
    value: "With Poly",
  });

  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: "" });
  const [poData, setPoData] = useState([]);
  const [stockAvailableBalance, setStockAvailableBalance] = useState(0);
  const [sampleGiftPcs, setSampleGiftPcs] = useState(0);
  const [leftoverPcs, setLeftoverPcs] = useState(0);
  const [balanceAvailable, setBalanceAvailable] = useState(0);
  const [takenPcs, setTakenPcs] = useState(0);
  const [isShow, setIsShow] = useState(false);

  //Transfer Part
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });
  const [orderPoOption, setOrderPoOption] = useState(null);
  const [selectedOrderPo, setSelectedOrderPo] = useState({
    label: "",
    value: "",
  });

  const [orderBuyDateOption, setOrderBuyDateOption] = useState(null);
  const [selectedOrderBuyDate, setSelectedOrderBuyDate] = useState({
    label: "",
    value: "",
  });
  const [orderShipDateOption, setOrderShipDateOption] = useState(null);
  const [selectedOrderShipDate, setSelectedOrderShipDate] = useState({
    label: "",
    value: "",
  });
  const [orderSetCodeOption, setOrderSetCodeOption] = useState(null);
  const [selectedOrderSetCode, setSelectedOrderSetCode] = useState({
    label: "",
    value: "",
  });
  const [orderProtoOption, setOrderProtoOption] = useState(null);
  const [selectedOrderProto, setSelectedOrderProto] = useState({
    label: "",
    value: "",
  });
  const [orderDestinationPlaceOption, setOrderDestinationPlaceOption] =
    useState(null);
  const [selectedOrderDestinationPlace, setSelectedOrderDestinationPlace] =
    useState({
      label: "",
      value: "",
    });

  const [orderDeliveryPlaceOption, setOrderDeliveryPlaceOption] =
    useState(null);
  const [selectedOrderDeliveryPlace, setSelectedOrderDeliveryPlace] = useState({
    label: "",
    value: "",
  });
  const [orderItemNumberOption, setOrderItemNumberOption] = useState(null);
  const [selectedOrderItemNumber, setSelectedOrderItemNumber] = useState({
    label: "",
    value: "",
  });

  //End Transfer Part

  useEffect(() => {
    loadCompany();
  }, []);

  useEffect(() => {
    var sum = 0;
    data1?.map((data) => {
      sum = sum + parseInt(data.takenqty);
    });
    setTotalTakenQtyAddedList(sum);
  }, [data1]);

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    ":focus": {
      border: "1px solid rgb(179, 219, 255)",
    },
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  //Transfer Part

  const loadPoOptionsOnOrderStyleChange = async (byr, sgn, styleid, po) => {
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;

    return instance
      .post(
        `stock_balance_declaration/get_po_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          styleid
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => setOrderPoOption(res.data.res));
  };

  const handleChangePo = async (byr, sgn, style, po) => {
    var Byr = byr ? byr : 0;
    var Sgn = sgn ? sgn : 0;
    var Style = style ? style : 0;
    var Po = po ? po : 0;

    instance
      .post(
        `stock_balance_declaration/get_buydate_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderBuyDateOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_shipdate_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderShipDateOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_setcode_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderSetCodeOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_protono_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderProtoOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_destination_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderDestinationPlaceOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_delivery_place_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderDeliveryPlaceOption(res.data.res));

    instance
      .post(
        `stock_balance_declaration/get_item_number_leftover_to_poly/${encodeURIComponent(
          Byr
        )}/${encodeURIComponent(Sgn)}/${encodeURIComponent(
          Style
        )}/${encodeURIComponent(Po)}`
      )
      .then((res) => setOrderItemNumberOption(res.data.res));
  };

  //End Transfer Part

  const loadData = () => {
    setData([]);
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);

    const companyid = selectedCompany.value ? selectedCompany.value : "0";
    const buyerid = selectedBuyer.value ? selectedBuyer.value : "0";
    const seasonid = selectedSeason.value ? selectedSeason.value : "0";
    const styleid = selectedStyle.value ? selectedStyle.value : "0";
    const color = selectedColor.value ? selectedColor.value : "0";
    const size = selectedSize.value ? selectedSize.value : "0";

    if (companyid && buyerid && seasonid && styleid && color && size) {
      instance
        .post(
          `stock_balance_declaration/get_leftover_to_poly_trns_data/${encodeURIComponent(
            companyid
          )}/${encodeURIComponent(buyerid)}/${encodeURIComponent(
            seasonid
          )}/${encodeURIComponent(styleid)}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(size)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);
          if (result) {
            setData(result);
            setStockAvailableBalance(parseInt(result[0].StockAvailablePcs));
            setSampleGiftPcs(parseInt(result[0].GiftSample));
            setLeftoverPcs(parseInt(result[0].LeftoverPcs));
            setBalanceAvailable(parseInt(result[0].AvailableBalance));
            setTakenPcs(0);
          } else {
            toast.error("No Data Found!!!");
          }
        });
    } else {
      toast.error("Please select all the required fields");
    }
  };

  const loadPolyFloor = async (companyName) => {
    return await instance
      .post(`Common/getFloorByCompany/${encodeURIComponent(companyName)}`)
      .then((res) => {
        setFloorOption(res.data.res);
      });
  };

  const loadCompany = async () => {
    await instance
      .post(`stock_balance_declaration/Get_Leftover_Second_Goods_Company`)
      .then((res) => {
        setCompanyOption(res.data.res);
      });
  };

  const loadBuyerOptions = async (companyid) => {
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Buyer/${encodeURIComponent(
          companyid
        )}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = async (cmpny, value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);

    var buyer = value;
    await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Season/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(buyer)}`
      )
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = async (sgn, styl) => {
    var cmpny = selectedCompany.value;
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Style/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadColorOptions = async (styl, color) => {
    var cmpny = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Color/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        // var allcolor = res.data.res;
        // allcolor.unshift({ value: "0", label: "All Color" });
        // setColorOption(allcolor);
        setColorOption(res.data.res);
      });
  };

  const loadSizeOptions = async (styl, color, size) => {
    var cmpny = selectedCompany.value;
    var byr = selectedBuyer.value;
    var sgn = selectedSeason.value;
    return await instance
      .post(
        `stock_balance_declaration/Get_Leftover_Second_Goods_Size/${encodeURIComponent(
          cmpny
        )}/${encodeURIComponent(byr)}/${encodeURIComponent(
          sgn
        )}/${encodeURIComponent(styl)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };
  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setCompanyOption(null);
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });
    setColorOption([]);
    setSizeOption([]);
    setSelectedColor({ label: "", value: "" });
    setSelectedSize({ label: "", value: "" });
    setStockAvailableBalance(0);
    setSampleGiftPcs(0);
    setLeftoverPcs(0);
    setBalanceAvailable(0);
    setTakenPcs(0);
    setData1([]);
    setData([]);
    setTotalTakenQty(0);
    setSelectedTakenType({ lable: "", value: "" });
    loadCompany();

    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setOrderPoOption(null);
    setSelectedOrderPo({ label: "", value: "" });
    setOrderBuyDateOption();
    setSelectedOrderBuyDate({ label: "", value: "" });
    setOrderShipDateOption();
    setSelectedOrderShipDate({ label: "", value: "" });
    setOrderSetCodeOption();
    setSelectedOrderSetCode({ label: "", value: "" });
    setOrderProtoOption();
    setSelectedOrderProto({ label: "", value: "" });
    setOrderDestinationPlaceOption();
    setSelectedOrderDestinationPlace({ label: "", value: "" });
    setOrderDeliveryPlaceOption();
    setSelectedOrderDeliveryPlace({ label: "", value: "" });
    setOrderItemNumberOption();
    setSelectedOrderItemNumber({ label: "", value: "" });
  };

  const handleSelectChange = (row) => {
    var total = 0;
    row.map((e) => {
      if (e.tableData.checked == true) {
        total += e.takenqty;
      }
      setTotalTakenQty(total);
    });
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "COLOR",
      field: "Color",
    },
    {
      title: "SIZE",
      field: "Size",
    },
    {
      title: "Leftover Available Pcs",
      field: "TotalBalance",
    },

    {
      title: "Gift/Sample",
      field: "GiftSampleTaken",
    },

    {
      title: "Available Balance",
      field: "AvailableBalance",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle1}
            value={props.takenqty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  if (parseInt(e.target.value) > props.CheckAvailableBalance) {
                    toast.warning("Can't take more than available");
                    props.takenqty = props.CheckAvailableBalance;
                    props.AvailableBalance = props.CheckAvailableBalance;
                  } else {
                    if (e.target.value == "") {
                      props.AvailableBalance = props.CheckAvailableBalance;
                      props.takenqty = "";
                    } else {
                      props.takenqty = parseInt(e.target.value);
                      props.AvailableBalance =
                        props.CheckAvailableBalance - parseInt(e.target.value);
                    }
                  }
                }
              });
              setData((data) => [...data]);
              //--------summation--------
              var total = 0;
              data.map((e) => {
                if (e.tableData.checked === true) {
                  total += e.takenqty;
                }
              });
              setTotalTakenQty(total);
              //--------summation--------
            }}
          />
        );
      },
    },
  ];

  var columns1 = [
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },
    {
      title: "STYLE",
      field: "style",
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
      title: "po no",
      field: "polypono",
    },
    {
      title: "poly company",
      field: "polycompanyname",
    },
    {
      title: "poly floor",
      field: "polyfloorname",
    },
    {
      title: "Taken Qty",
      field: "takenqty",
    },
  ];

  const handleRowAdd1 = (value) => {
    var tempArray = [];
    var tableRowData1 = {};

    if (selectedTakenType.label) {
      var checkedLength = 0;
      var totalTakenQuantity = 0;
      var dtExists = 0;
      data.map((dt) => {
        if (dt.tableData.checked == true) {
          if (dt.takenqty > 0) {
            if (data1.length > 0) {
              data1?.map((dt1) => {
                if (
                  dt.BuyerName === dt1.BuyerName &&
                  dt.SeasonName === dt1.SeasonName &&
                  dt.StyleName === dt1.style &&
                  dt.Color === dt1.Color &&
                  dt.Size === dt1.Size
                ) {
                  toast.error("Data already added");
                  dtExists += 1;
                  totalTakenQuantity = totalTakenQty;
                }
              });

              if (dtExists < 1) {
                checkedLength += 1;
                totalTakenQuantity = totalTakenQty + dt.takenqty;
                dt.takenType = selectedTakenType.label;
                dt.style = selectedStyle.label;
                dt.buyer = dt.BuyerName;
                dt.season = dt.SeasonName;

                data1.push(dt);
              }
            } else {
              checkedLength += 1;
              totalTakenQuantity = totalTakenQty + dt.takenqty;
              dt.takenType = selectedTakenType.label;
              dt.style = selectedStyle.label;
              dt.buyer = dt.BuyerName;
              dt.season = dt.SeasonName;

              data1.push(dt);
            }
          } else {
            toast.error("Taken Quantity can't be zero.");
          }
        } else {
          tempArray.push(dt);
        }
      });

      if (dtExists < 1) {
        if (checkedLength < 1) {
          toast.error("Please select checkbox.");
        }
      }
      setTotalTakenQtyAddedList(0);
      setTotalTakenQty(0);
      setData(tempArray);
      setData1([...data1]);
      setData([...tempArray]);
    } else {
      toast.error(`Please Enter All Required Fields `);
    }
  };

  const postAllData = async () => {
    var DetailArray = [];

    data1?.forEach((data) => {
      DetailArray.push({
        id: 0,
        buyer: data.buyer,
        season: data.season,
        style: data.style,
        color: data.Color,
        size: data.Size,
        buyerid: data.BuyerId,
        seasonid: data.SeasonId,
        styleid: data.StyleId,
        takenqty: parseInt(data.takenqty),

        companyid: selectedCompany.value,
        takentype: selectedTakenType.label,
        floor: selectedFloor.label,
        po: selectedOrderPo.label,
        buydate: selectedOrderBuyDate.label ? selectedOrderBuyDate.label : null,
        shipdate: selectedOrderShipDate.label
          ? selectedOrderShipDate.label
          : null,
        setcode: selectedOrderSetCode.value,
        proto: selectedOrderProto.value,
        destinationplace: selectedOrderDestinationPlace.value,
        deliveryplace: selectedOrderDeliveryPlace.value,
        itemnumber: selectedOrderItemNumber.value,

        active: 1,
        ssogno: "",
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    if (
      selectedTakenType.label &&
      selectedCompany.value &&
      selectedFloor.label &&
      selectedOrderPo.label &&
      (orderBuyDateOption.length > 0 && selectedOrderBuyDate.label == ""
        ? false
        : true) &&
      (orderShipDateOption.length > 0 && selectedOrderShipDate.label == ""
        ? false
        : true) &&
      (orderSetCodeOption.length > 0 && selectedOrderSetCode.label == ""
        ? false
        : true) &&
      (orderProtoOption.length > 0 && selectedOrderProto.label == ""
        ? false
        : true) &&
      (orderDestinationPlaceOption.length > 0 &&
      selectedOrderDestinationPlace.label == ""
        ? false
        : true) &&
      (orderDeliveryPlaceOption.length > 0 &&
      selectedOrderDeliveryPlace.label == ""
        ? false
        : true) &&
      (orderItemNumberOption.length > 0 && selectedOrderItemNumber.label == ""
        ? false
        : true)
    ) {
      if (DetailArray.length > 0) {
        await instance
          .post(
            "stock_balance_declaration/CreateUpdateLeftoverToFgTrans",
            JSON.stringify(DetailArray)
          )
          .then((res) => {
            if (parseInt(res.data.res) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                backToList();
              }, 1000);
            } else {
              toast.error(`Data not saved`);
            }
          });
      } else {
        toast.error(`Details data not found`);
      }
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
    setIsSubmitDisabled(false);
  };

  return (
    <>
      <div>
        <ToastLoad />
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Type:</label>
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
                            options={takenTypeOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedTakenType({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedTakenType.value,
                              label: selectedTakenType.label,
                            }}
                          />
                        )}
                        name="takentype"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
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

                              setSelectedBuyer({ label: "", value: "" });
                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });
                              setSeason(null);
                              setSelectedSeason({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
                              setStockAvailableBalance(0);
                              setSampleGiftPcs(0);
                              setLeftoverPcs(0);
                              setBalanceAvailable(0);
                              setTakenPcs(0);
                              setData1([]);
                              setData([]);
                              setTotalTakenQty(0);

                              setSelectedFloor({ label: "", value: "" });
                              setOrderPoOption(null);
                              setSelectedOrderPo({ label: "", value: "" });
                              setOrderBuyDateOption();
                              setSelectedOrderBuyDate({ label: "", value: "" });
                              setOrderShipDateOption();
                              setSelectedOrderShipDate({
                                label: "",
                                value: "",
                              });
                              setOrderSetCodeOption();
                              setSelectedOrderSetCode({ label: "", value: "" });
                              setOrderProtoOption();
                              setSelectedOrderProto({ label: "", value: "" });
                              setOrderDestinationPlaceOption();
                              setSelectedOrderDestinationPlace({
                                label: "",
                                value: "",
                              });
                              setOrderDeliveryPlaceOption();
                              setSelectedOrderDeliveryPlace({
                                label: "",
                                value: "",
                              });
                              setOrderItemNumberOption();
                              setSelectedOrderItemNumber({
                                label: "",
                                value: "",
                              });

                              loadBuyerOptions(e.value);
                              loadPolyFloor(e.label);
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
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setStyleOption(null);
                              setSelectedStyle({ label: "", value: "" });
                              setSeason(null);
                              setSelectedSeason({ label: "", value: "" });
                              setColorOption([]);
                              setSizeOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setSelectedSize({ label: "", value: "" });
                              setStockAvailableBalance(0);
                              setSampleGiftPcs(0);
                              setLeftoverPcs(0);
                              setBalanceAvailable(0);
                              setTakenPcs(0);
                              setData1([]);
                              setData([]);
                              setTotalTakenQty(0);

                              setSelectedFloor({ label: "", value: "" });
                              setOrderPoOption(null);
                              setSelectedOrderPo({ label: "", value: "" });
                              setOrderBuyDateOption();
                              setSelectedOrderBuyDate({ label: "", value: "" });
                              setOrderShipDateOption();
                              setSelectedOrderShipDate({
                                label: "",
                                value: "",
                              });
                              setOrderSetCodeOption();
                              setSelectedOrderSetCode({ label: "", value: "" });
                              setOrderProtoOption();
                              setSelectedOrderProto({ label: "", value: "" });
                              setOrderDestinationPlaceOption();
                              setSelectedOrderDestinationPlace({
                                label: "",
                                value: "",
                              });
                              setOrderDeliveryPlaceOption();
                              setSelectedOrderDeliveryPlace({
                                label: "",
                                value: "",
                              });
                              setOrderItemNumberOption();
                              setSelectedOrderItemNumber({
                                label: "",
                                value: "",
                              });

                              handleChangeBuyer(selectedCompany.value, e.value);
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
                              options={season}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStyleOption(null);
                                setSelectedStyle({ label: "", value: "" });
                                setColorOption([]);
                                setSizeOption([]);
                                setSelectedColor({ label: "", value: "" });
                                setSelectedSize({ label: "", value: "" });
                                setStockAvailableBalance(0);
                                setSampleGiftPcs(0);
                                setLeftoverPcs(0);
                                setBalanceAvailable(0);
                                setTakenPcs(0);
                                setData1([]);
                                setData([]);
                                setTotalTakenQty(0);

                                setSelectedFloor({ label: "", value: "" });
                                setOrderPoOption(null);
                                setSelectedOrderPo({ label: "", value: "" });
                                setOrderBuyDateOption();
                                setSelectedOrderBuyDate({
                                  label: "",
                                  value: "",
                                });
                                setOrderShipDateOption();
                                setSelectedOrderShipDate({
                                  label: "",
                                  value: "",
                                });
                                setOrderSetCodeOption();
                                setSelectedOrderSetCode({
                                  label: "",
                                  value: "",
                                });
                                setOrderProtoOption();
                                setSelectedOrderProto({ label: "", value: "" });
                                setOrderDestinationPlaceOption();
                                setSelectedOrderDestinationPlace({
                                  label: "",
                                  value: "",
                                });
                                setOrderDeliveryPlaceOption();
                                setSelectedOrderDeliveryPlace({
                                  label: "",
                                  value: "",
                                });
                                setOrderItemNumberOption();
                                setSelectedOrderItemNumber({
                                  label: "",
                                  value: "",
                                });

                                loadStyleOptions(e.value, 0);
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
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),

                                setColorOption([]),
                                setSizeOption([]),
                                setSelectedColor({ label: "", value: "" }),
                                setSelectedSize({ label: "", value: "" }),
                                setStockAvailableBalance(0),
                                setSampleGiftPcs(0),
                                setLeftoverPcs(0),
                                setBalanceAvailable(0),
                                setTakenPcs(0),
                                setData1([]),
                                setData([]),
                                setTotalTakenQty(0),

                                setSelectedFloor({ label: "", value: "" }),
                                setOrderPoOption(null),
                                setSelectedOrderPo({ label: "", value: "" }),
                                setOrderBuyDateOption(),
                                setSelectedOrderBuyDate({
                                  label: "",
                                  value: "",
                                }),
                                setOrderShipDateOption(),
                                setSelectedOrderShipDate({
                                  label: "",
                                  value: "",
                                }),
                                setOrderSetCodeOption(),
                                setSelectedOrderSetCode({
                                  label: "",
                                  value: "",
                                }),
                                setOrderProtoOption(),
                                setSelectedOrderProto({ label: "", value: "" }),
                                setOrderDestinationPlaceOption(),
                                setSelectedOrderDestinationPlace({
                                  label: "",
                                  value: "",
                                }),
                                setOrderDeliveryPlaceOption(),
                                setSelectedOrderDeliveryPlace({
                                  label: "",
                                  value: "",
                                }),
                                setOrderItemNumberOption(),
                                setSelectedOrderItemNumber({
                                  label: "",
                                  value: "",
                                }),

                                loadColorOptions(val.value, 0),
                                loadSizeOptions(val.value, 0, 0)
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadStyleOptions(selectedSeason.value, e);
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
                      <label className="control-label required">Color:</label>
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                val.label === "All Color"
                                  ? loadSizeOptions(selectedStyle.value, 0, 0)
                                  : loadSizeOptions(
                                      selectedStyle.value,
                                      val.label,
                                      0
                                    )
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadColorOptions(selectedStyle.value, e);
                            //   }
                            // }}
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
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
                            options={sizeOption ? sizeOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            // onInputChange={(e, value) => {
                            //   if (value !== "") {
                            //     loadSizeOptions(
                            //       selectedStyle.value,
                            //       selectedColor.label,
                            //       e
                            //     );
                            //   }
                            // }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="pull-right">
                    <div className="row">
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Qty
                          </label>
                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={totalTakenQty}
                          />
                        </div>
                      </div>
                      <div className="col-lg-3">
                        <div className="d-flex flex-column bg-warning">
                          <label className="control-label text-center">
                            Total Taken Qty
                          </label>
                          <input
                            readOnly
                            type="text"
                            style={{
                              width: "100%",
                              height: "30px",
                              border: "1px solid #ced4da",
                              borderRadius: "0.25rem",
                              color: "black",
                              textAlign: "center",
                            }}
                            name="total"
                            id="total"
                            value={totalTakenQtyAddedList}
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <ul className="list-inline m-0">
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info ml-1"
                              onClick={() => {
                                loadData();
                              }}
                              style={{ borderRadius: "4px" }}
                            >
                              Find
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-danger ml-1"
                              onClick={resetForm}
                              style={{ borderRadius: "4px" }}
                            >
                              Reset
                            </button>
                          </li>
                          <li className="list-inline-item">
                            <button
                              type="button"
                              className="btn btn-info"
                              onClick={backToList}
                              style={{ borderRadius: "4px" }}
                            >
                              Back
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ToastLoad />
        {data.length > 0 ? (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  title="SIZE DETAILS"
                  columns={columns}
                  onSelectionChange={handleSelectChange}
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
                  //   maxBodyHeight: "300px",
                  //   selection: true,
                  // }}
                  options={{
                    selection: true,
                    exportButton: false,
                    exportAllData: true,
                    toolbar: true,
                    paging: false,
                    search: true,
                    headerStyle: {
                      padding: "10px",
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
                    // row: {
                    //   transition: "all 300ms ease 0s",
                    //  backgroundColor: "white",
                    //  color: "black",
                    //  opacity: "6.2 !important",
                    // },

                    maxBodyHeight: 400,
                    actionsColumnIndex: -1,
                    addRowPosition: "last",
                  }}
                />
              </Grid>
            </Grid>
            <div>
              <div>
                <div className="form-row">
                  <div className="form-group col-md-12">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        style={{ borderRadius: "4px" }}
                        onClick={(e) => {
                          handleRowAdd1();
                        }}
                      >
                        <i className="fa fa-plus "></i>
                        Add To List
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {data1.length > 0 ? (
          <div>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <MaterialTable
                  columns={columns1}
                  title="Sizewise List"
                  icons={tableIcons}
                  data={data1}
                  style={{
                    whiteSpace: "pre",
                    overflowY: "auto",
                    textOverflow: "ellipsis",
                    overflow: "hidden",
                  }}
                  // localization={{
                  //   toolbar: {
                  //     exportCSVName: "Export Excel",
                  //     exportPDFName: "Export PDF",
                  //   },
                  // }}
                  options={{
                    exportButton: false,
                    exportAllData: true,
                    toolbar: false,
                    paging: false,
                    search: false,
                    headerStyle: {
                      padding: "10px",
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
                    // row: {
                    //   transition: "all 300ms ease 0s",
                    //  backgroundColor: "white",
                    //  color: "black",
                    //  opacity: "6.2 !important",
                    // },

                    maxBodyHeight: 400,
                    actionsColumnIndex: -0,
                    addRowPosition: "last",
                  }}
                  editable={{
                    onRowDelete: (deleteData) =>
                      new Promise((resolve, reject) => {
                        setTimeout(() => {
                          const dataDelete = [...data1];
                          const index = deleteData.tableData.id;
                          dataDelete.splice(index, 1);
                          setData1([...dataDelete]);

                          resolve();
                        }, 1000);
                      }),
                  }}
                />
              </Grid>
            </Grid>
            <div className="pt-2">
              <div
                className="card-body"
                style={{
                  backgroundColor: "rgb(139 223 139)",
                  paddingTop: "5px",
                }}
              >
                <h1 className="text-center  text-lg font-weight-bold mb-4 mt-2 ">
                  <span className="bg-info p-2">Transfer To</span>
                </h1>
                <div className="form-row">
                  {/* Floor Name  */}

                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Floor:</label>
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
                              options={floorOption}
                              onChange={(e) => {
                                onChange(e.label);

                                setSelectedFloor({
                                  label: e.label,
                                  value: e.value,
                                });
                                loadPoOptionsOnOrderStyleChange(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedStyle.value,
                                  0
                                );
                              }}
                              value={{
                                value: selectedFloor.value,
                                label: selectedFloor.label,
                              }}
                            />
                          )}
                          name="floorname"
                          control={control}
                        />
                      </div>
                    </div>
                  </div>
                  {/* PO */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">PO:</label>
                      </div>
                      <div className="col-lg-7">
                        <Controller
                          control={control}
                          name="orderPO"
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
                              options={orderPoOption ? orderPoOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.label, val.value),
                                  setSelectedOrderPo({
                                    label: val.label,
                                    value: val.value,
                                  }),
                                  handleChangePo(
                                    selectedBuyer.value,
                                    selectedSeason.value,
                                    selectedStyle.value,
                                    val.label
                                  ),
                                  setOrderBuyDateOption(),
                                  setSelectedOrderBuyDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderShipDateOption(),
                                  setSelectedOrderShipDate({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderSetCodeOption(),
                                  setSelectedOrderSetCode({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderProtoOption(),
                                  setSelectedOrderProto({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDestinationPlaceOption(),
                                  setSelectedOrderDestinationPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderDeliveryPlaceOption(),
                                  setSelectedOrderDeliveryPlace({
                                    label: "",
                                    value: "",
                                  }),

                                  setOrderItemNumberOption(),
                                  setSelectedOrderItemNumber({
                                    label: "",
                                    value: "",
                                  })
                                )
                              }
                              // onInputChange={(e, value) => {
                              //   if (value !== "") {
                              //     loadPoOptionsOnOrderStyleChange(
                              //       // selectedCompany.value,
                              //       selectedBuyer.value,
                              //       selectedSeason.value,
                              //       selectedStyle.value,
                              //       e
                              //     );
                              //   }
                              // }}
                              value={{
                                label: selectedOrderPo.label,
                                value: selectedOrderPo.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Buy Date  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Buy Date:
                        </label>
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
                              options={
                                orderBuyDateOption ? orderBuyDateOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderBuyDate({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderBuyDate.label,
                                value: selectedOrderBuyDate.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Ship Date  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Ship Date:
                        </label>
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
                              options={
                                orderShipDateOption ? orderShipDateOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderShipDate({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderShipDate.label,
                                value: selectedOrderShipDate.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Set Code  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Set Code:
                        </label>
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
                              options={
                                orderSetCodeOption ? orderSetCodeOption : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderSetCode({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderSetCode.label,
                                value: selectedOrderSetCode.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Proto  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">Proto:</label>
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
                              options={orderProtoOption ? orderProtoOption : []}
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderProto({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderProto.label,
                                value: selectedOrderProto.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Destination Place  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Destination Place:
                        </label>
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
                              options={
                                orderDestinationPlaceOption
                                  ? orderDestinationPlaceOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderDestinationPlace({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderDestinationPlace.label,
                                value: selectedOrderDestinationPlace.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Delivery Place  */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Delivery Place:
                        </label>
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
                              options={
                                orderDeliveryPlaceOption
                                  ? orderDeliveryPlaceOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderDeliveryPlace({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderDeliveryPlace.label,
                                value: selectedOrderDeliveryPlace.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  {/* Item Number */}
                  <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Item Number:
                        </label>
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
                              options={
                                orderItemNumberOption
                                  ? orderItemNumberOption
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedOrderItemNumber({
                                    label: val.label,
                                    value: val.value,
                                  })
                                )
                              }
                              value={{
                                label: selectedOrderItemNumber.label,
                                value: selectedOrderItemNumber.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-9">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
                        style={{ borderRadius: "4px" }}
                        onClick={(e) => {
                          setIsSubmitDisabled(true);
                          postAllData();
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        submit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        <ToastLoad />
      </div>
    </>
  );
}
export default LeftoverToFinishingTransferCreate;
