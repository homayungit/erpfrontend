import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";

function ShipdateUpdate() {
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

  const globalValue = useContext(GlobalValue);
  const [isUpdateDisabled, setIsUpdateDisabled] = useState(false);
  const [data, setData] = useState([]);
  const [tableSerials, setTableSerials] = useState([]);
  const [orderData, setOrderData] = useState([]);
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
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [buyDateOption, setBuyDateOption] = useState(null);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });
  const [shipDateOption, setShipDateOption] = useState(null);
  const [selectedShipDate, setSelectedShipDate] = useState({
    label: "",
    value: "",
  });
  const [protoNoOption, setProtoNoOption] = useState([]);
  const [selectedProtoNo, setSelectedProtoNo] = useState({
    label: "",
    value: "",
  });

  const [setCodeOption, setSetCodeOption] = useState([]);
  const [selectedSetCode, setSelectedSetCode] = useState({
    label: "",
    value: "",
  });
  const [destinationOption, setDestinationOption] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState({
    label: "",
    value: "",
  });

  var columns = [
    {
      title: "Status",
      field: "Status",
      width: 150,
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "Ship Date",
      field: "ShipDate",
    },
    {
      title: "Buy Date",
      field: "BuyDate",
    },
    {
      title: "Destination Place",
      field: "DestinationPlace",
    },
    {
      title: "Delivery Place",
      field: "DeliveryPlace",
    },
    {
      title: "Proto No",
      field: "ProtoNo",
    },
    {
      title: "Set Code",
      field: "SetCode",
    },
  ];

  var columns1 = [
    {
      title: "Status",
      field: "Status",
      width: 150,
      render: (rowData) => (
        <div
          style={{
            paddingRight: "5px",
            paddingLeft: "5px",
          }}
        >
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "Ship Date",
      field: "ShipDate",
      width: 150,
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.ShipDate &&
              rowData.ShipDate !== orderData[0].ShipDate
                ? "red"
                : "",
          }}
        >
          {rowData.ShipDate}
        </div>
      ),
    },
    {
      title: "Buy Date",
      field: "BuyDate",
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.ShipDate &&
              rowData.BuyDate !== orderData[0].BuyDate
                ? "red"
                : "",
          }}
        >
          {rowData.BuyDate}
        </div>
      ),
    },
    {
      title: "Dest. Place",
      field: "DestinationPlace",
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.DestinationPlace &&
              rowData.DestinationPlace !== orderData[0].DestinationPlace
                ? "red"
                : "",
          }}
        >
          {rowData.DestinationPlace}
        </div>
      ),
    },
    {
      title: "Deli. Place",
      field: "DeliveryPlace",
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.DeliveryPlace &&
              rowData.DeliveryPlace !== orderData[0].DeliveryPlace
                ? "red"
                : "",
          }}
        >
          {rowData.DeliveryPlace}
        </div>
      ),
    },
    {
      title: "Proto No",
      field: "ProtoNo",
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.ProtoNo &&
              rowData.ProtoNo !== orderData[0].ProtoNo
                ? "red"
                : "",
          }}
        >
          {rowData.ProtoNo}
        </div>
      ),
    },
    {
      title: "Set Code",
      field: "SetCode",
      render: (rowData) => (
        <div
          style={{
            color:
              orderData?.[0]?.SetCode &&
              rowData.SetCode !== orderData[0].SetCode
                ? "red"
                : "",
          }}
        >
          {rowData.SetCode}
        </div>
      ),
    },
    {
      title: "error",
      field: "Error",
      render: (rowData) => (
        <div
          style={{
            backgroundColor: rowData.Error ? "#FAA0A0" : "",
            marginRight: "3px",
            // paddingLeft: "5px",
          }}
        >
          {rowData.Error}
        </div>
      ),
    },
  ];

  useEffect(() => {
    loadBuyer();
  }, []);

  const loadBuyer = () => {
    instance.post(`Common/GetDropDownBuyer`).then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (buyerId, seasonId) => {
    return instance
      .post(
        `Common/get_style_buyer_season_captype/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          0
        )}/${encodeURIComponent(0)}`
      )
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (buyerId, seasonId, styleId) => {
    debugger;
    return instance
      .post(
        `Common/get_po_buyer_wise_by_order_infoupd/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadColor = (po) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    instance
      .post(
        `Common/get_po_color_buyer_wise_plan_board/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });
  };

  const loadSize = (color) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;

    instance
      .post(
        `Common/get_size_by_buyer_season_style_po_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
      });
  };

  const loadShipDate = (size) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;

    instance
      .post(
        `Common/get_shipdate_by_buyer_season_style_po_color_size/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}`
      )
      .then((res) => {
        setShipDateOption(res.data.res);
      });
  };

  const loadBuyDate = (shipdate) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var size = selectedSize.value;
    var buyDate = "0";
    var protono = "0";
    var setcode = "0";

    instance
      .post(
        `Common/get_buydate_buy_buyer_season_style_po_color_size_shipdate/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(shipdate)}`
      )
      .then((res) => {
        setBuyDateOption(res.data.res);
      });

    instance
      .post(
        `Common/get_protono_buyer_season_style_po_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    instance
      .post(
        `Common/get_setcode_buyer_season_style_po_color_size/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(protono)}`
      )
      .then((res) => {
        setSetCodeOption(res.data.res);
      });

    instance
      .post(
        `Common/get_destination_buyer_season_style_po_color_size_proto/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(
          protono
        )}/${encodeURIComponent(setcode)}`
      )
      .then((res) => {
        setDestinationOption(res.data.res);
      });
  };

  const loadProtoNo = (p_buyDate) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var size = selectedSize.value;
    var shipdate = selectedShipDate.value;
    var buyDate = p_buyDate ? p_buyDate : "0";
    var protono = "0";
    var setcode = "0";

    instance
      .post(
        `Common/get_protono_buyer_season_style_po_color/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}`
      )
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    instance
      .post(
        `Common/get_setcode_buyer_season_style_po_color_size/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(protono)}`
      )
      .then((res) => {
        setSetCodeOption(res.data.res);
      });

    instance
      .post(
        `Common/get_destination_buyer_season_style_po_color_size_proto/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buyDate)}/${encodeURIComponent(
          protono
        )}/${encodeURIComponent(setcode)}`
      )
      .then((res) => {
        setDestinationOption(res.data.res);
      });
  };

  const loadSetCode = (p_protono) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var size = selectedSize.label;
    var shipdate = selectedShipDate.label;
    var buydate = selectedBuyDate.label ? selectedBuyDate.label : "0";
    var protono = p_protono ? p_protono : "0";
    var setcode = "0";

    instance
      .post(
        `Common/get_setcode_buyer_season_style_po_color_size/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buydate)}/${encodeURIComponent(protono)}`
      )
      .then((res) => {
        console.log(res.data.res);
        setSetCodeOption(res.data.res);
      });

    instance
      .post(
        `Common/get_destination_buyer_season_style_po_color_size_proto/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buydate)}/${encodeURIComponent(
          protono
        )}/${encodeURIComponent(setcode)}`
      )
      .then((res) => {
        setDestinationOption(res.data.res);
      });
  };

  const loadDestination = (p_setcode) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var size = selectedSize.label;
    var shipdate = selectedShipDate.label;
    var buydate = selectedBuyDate.label ? selectedBuyDate.label : "0";
    var protono = selectedProtoNo.label ? selectedProtoNo.label : "0";
    var setcode = p_setcode ? p_setcode : "0";

    instance
      .post(
        `Common/get_destination_buyer_season_style_po_color_size_proto/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(po)}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(size)}/${encodeURIComponent(
          shipdate
        )}/${encodeURIComponent(buydate)}/${encodeURIComponent(
          protono
        )}/${encodeURIComponent(setcode)}`
      )
      .then((res) => {
        setDestinationOption(res.data.res);
      });
  };

  const findShipDate = () => {
    debugger;
    setTableSerials([]);
    var buyerId = selectedBuyer.value;
    var buyerName = selectedBuyer.label;
    var seasonId = selectedSeason.value;
    var seasonName = selectedSeason.label;
    var styleId = selectedStyle.value;
    var styleName = selectedStyle.label;
    var po = selectedPo.label;

    var color = selectedColor.label ? selectedColor.label : "0";
    var size = selectedSize.label ? selectedSize.label : "0";
    var shipdate = selectedShipDate.label ? selectedShipDate.label : "0";
    var buydate = selectedBuyDate.label ? selectedBuyDate.label : "0";
    var protono = selectedProtoNo.label ? selectedProtoNo.label : "0";
    var setcode = selectedSetCode.label ? selectedSetCode.label : "0";
    var destination = selectedDestination.label
      ? selectedDestination.label
      : "0";

    if (buyerId && seasonId && styleId && po) {
      instance
        .post(
          `MismatchUpdate/get_shipdate/${encodeURIComponent(
            buyerId
          )}/${encodeURIComponent(buyerName)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(seasonName)}/${encodeURIComponent(
            styleId
          )}/${encodeURIComponent(styleName)}/${encodeURIComponent(
            po
          )}/${encodeURIComponent(color)}/${encodeURIComponent(
            size
          )}/${encodeURIComponent(shipdate)}/${encodeURIComponent(
            buydate
          )}/${encodeURIComponent(protono)}/${encodeURIComponent(
            setcode
          )}/${encodeURIComponent(destination)}`
        )
        .then((res) => {
          var value = JSON.parse(res.data.res);
          var orderdata = value.filter((item) => item.Sl === 1);
          var tblSrl = [];
          var vError = "";

          if (orderdata.length === 1) {
            value.forEach((val) => {
              if (val.ShipDate !== orderdata[0].ShipDate) {
                vError = vError + "Ship Date not match, ";
              }

              if (val.BuyDate !== orderdata[0].BuyDate) {
                vError = vError + "Buye Date not match, ";
              }

              if (val.DestinationPlace !== orderdata[0].DestinationPlace) {
                vError = vError + "Destination Place not match, ";
              }

              if (val.DeliveryPlace !== orderdata[0].DeliveryPlace) {
                vError = vError + "Delivery Place not match, ";
              }

              if (val.ProtoNo !== orderdata[0].ProtoNo) {
                vError = vError + "Proto No not match, ";
              }

              if (val.SetCode !== orderdata[0].SetCode) {
                vError = vError + "Set Code not match, ";
              }

              if (val.ItemNumber !== orderdata[0].ItemNumber) {
                vError = vError + "Item Number not match, ";
              }

              if (vError) {
                val.Error = vError.slice(0, -2);
                //val.Error = vError;
                tblSrl.push(val.Status);
                vError = "";
              }
            });
          }

          // if (orderdata.length === 1) {
          //   value.forEach((val) => {
          //     if (
          //       val.ShipDate !== orderdata[0].ShipDate ||
          //       val.BuyDate !== orderdata[0].BuyDate ||
          //       val.DestinationPlace !== orderdata[0].DestinationPlace
          //     ) {
          //       val.Error =
          //         "Ship Date not match";
          //       tblSrl.push(val.Status);
          //     }
          //   });
          // }

          setTableSerials([...tblSrl]);
          setData(value);
          setOrderData(orderdata);
        });
    } else {
      toast.error("Please select all required fields");
    }
  };

  const updateShipDate = async () => {
    debugger;
    var masterData = {};

    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label &&
      orderData.length === 1
    ) {
      masterData.buyerid = parseInt(selectedBuyer.value);
      masterData.buyername = selectedBuyer.label;
      masterData.seasonid = parseInt(selectedSeason.value);
      masterData.seasonname = selectedSeason.label;
      masterData.styleid = parseInt(selectedStyle.value);
      masterData.stylename = selectedStyle.label;
      masterData.po = selectedPo.label;
      masterData.color = selectedColor.label ? selectedColor.label : "0";
      masterData.size = selectedSize.label ? selectedSize.label : "0";
      masterData.shipdate = selectedShipDate.label
        ? selectedShipDate.label
        : "0";
      masterData.buydate = selectedBuyDate.label ? selectedBuyDate.label : "0";
      masterData.protono = selectedProtoNo.label ? selectedProtoNo.label : "0";
      masterData.setcode = selectedSetCode.label ? selectedSetCode.label : "0";
      masterData.destination = selectedDestination.label
        ? selectedDestination.label
        : "0";
      masterData.newshipdate = orderData[0].ShipDate;
      masterData.newbuydate = orderData[0].BuyDate
        ? orderData[0].BuyDate
        : null;
      masterData.newdestinationplace = orderData[0].DestinationPlace
        ? orderData[0].DestinationPlace
        : "";
      masterData.newdeliveryplace = orderData[0].DeliveryPlace
        ? orderData[0].DeliveryPlace
        : "";
      masterData.newprotono = orderData[0].ProtoNo ? orderData[0].ProtoNo : "";
      masterData.newsetcode = orderData[0].SetCode ? orderData[0].SetCode : "";
      masterData.tableserials = tableSerials.join(",");

      const master = { ...masterData, ...globalValue };

      await instance
        .post("MismatchUpdate/UpdateOrderShipBuyDate", JSON.stringify(master))
        .then((res) => {
          var masterId = res.data.res;

          if (parseInt(masterId) > 0) {
            toast.success(`Updated Successfully`);

            setTimeout(function () {
              resetForm();
              //
            }, 1200);
          } else {
            toast.error(`Data not update!!!`);
          }
        });
    } else {
      toast.error("Please select all required fields");
    }

    setIsUpdateDisabled(true);
  };

  const resetForm = () => {
    // setSelectedBuyer({ label: "", value: "" });
    // setSeasonOption([]);
    // setSelectedSeason({ label: "", value: "" });
    // setStyleOption([]);
    // setSelectedStyle({ label: "", value: "" });
    // setPoOption([]);
    // setSelectedPo({ label: "", value: "" });
    setColorOption([]);
    setSelectedColor({ label: "", value: "" });
    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });
    setShipDateOption([]);
    setSelectedShipDate({ label: "", value: "" });
    setSelectedBuyDate({ label: "", value: "" });
    setBuyDateOption([]);
    setSelectedProtoNo({ label: "", value: "" });
    setProtoNoOption([]);
    setSelectedSetCode({ label: "", value: "" });
    setSetCodeOption([]);
    setSelectedDestination({ label: "", value: "" });
    setDestinationOption([]);
    setTableSerials("");
    setData([]);
    setOrderData([]);
    setIsUpdateDisabled(false);
  };

  return (
    <div>
      <div className="container-fluid m-0 col-md-12">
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
                              setSelectedSeason({ label: "", value: "" });
                              setSeasonOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setStyleOption([]);
                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setSelectedColor({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setSizeOption([]);
                              setShipDateOption([]);
                              setSelectedShipDate({ label: "", value: "" });
                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setProtoNoOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedDestination({ label: "", value: "" });
                              setDestinationOption([]);
                              setData([]);
                              setOrderData([]);
                              handleChangeBuyer(e.value);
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
                        Season:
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

                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                setSelectedStyle({ label: "", value: "" });
                                setStyleOption([]);
                                setPoOption([]);
                                setSelectedPo({ label: "", value: "" });
                                setSelectedColor({ label: "", value: "" });
                                setColorOption([]);
                                setSelectedSize({ label: "", value: "" });
                                setSizeOption([]);
                                setShipDateOption([]);
                                setSelectedShipDate({ label: "", value: "" });
                                setSelectedBuyDate({ label: "", value: "" });
                                setBuyDateOption([]);
                                setSelectedProtoNo({ label: "", value: "" });
                                setProtoNoOption([]);
                                setSelectedSetCode({ label: "", value: "" });
                                setSetCodeOption([]);
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                });
                                setDestinationOption([]);
                                setData([]);
                                setOrderData([]);
                                loadStyle(selectedBuyer.value, e.value);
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
                      <label className="control-label  required">Style:</label>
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
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setPoOption([]),
                                setSelectedPo({ label: "", value: "" }),
                                setSelectedColor({ label: "", value: "" }),
                                setColorOption([]),
                                setSelectedSize({ label: "", value: "" }),
                                setSizeOption([]),
                                setShipDateOption([]),
                                setSelectedShipDate({ label: "", value: "" }),
                                setSelectedBuyDate({ label: "", value: "" }),
                                setBuyDateOption([]),
                                setSelectedProtoNo({ label: "", value: "" }),
                                setProtoNoOption([]),
                                setSelectedSetCode({ label: "", value: "" }),
                                setSetCodeOption([]),
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                }),
                                setDestinationOption([]),
                                setData([]),
                                setOrderData([]),
                                loadPo(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  val.value
                                )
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
                      <label className="control-label required">Po:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="PoId"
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
                                setSelectedColor({ label: "", value: "" }),
                                setColorOption([]),
                                setSelectedSize({ label: "", value: "" }),
                                setSizeOption([]),
                                setShipDateOption([]),
                                setSelectedShipDate({ label: "", value: "" }),
                                setSelectedBuyDate({ label: "", value: "" }),
                                setBuyDateOption([]),
                                setSelectedProtoNo({ label: "", value: "" }),
                                setProtoNoOption([]),
                                setSelectedSetCode({ label: "", value: "" }),
                                setSetCodeOption([]),
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                }),
                                setDestinationOption([]),
                                setData([]),
                                setOrderData([]),
                                loadColor(val.label)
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
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Color:</label>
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
                            options={colorOption ? colorOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedColor({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setSelectedSize({ label: "", value: "" }),
                                setShipDateOption([]),
                                setSelectedShipDate({ label: "", value: "" }),
                                setSelectedBuyDate({ label: "", value: "" }),
                                setBuyDateOption([]),
                                setSizeOption([]),
                                setSelectedProtoNo({ label: "", value: "" }),
                                setProtoNoOption([]),
                                setSelectedSetCode({ label: "", value: "" }),
                                setSetCodeOption([]),
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                }),
                                setDestinationOption([]),
                                setData([]),
                                setOrderData([]),
                                loadSize(val.label)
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
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Size:</label>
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
                            options={sizeOption ? sizeOption : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedSize({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setShipDateOption([]),
                                setSelectedShipDate({ label: "", value: "" }),
                                setSelectedBuyDate({ label: "", value: "" }),
                                setBuyDateOption([]),
                                setSelectedProtoNo({ label: "", value: "" }),
                                setProtoNoOption([]),
                                setSelectedSetCode({ label: "", value: "" }),
                                setSetCodeOption([]),
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                }),
                                setDestinationOption([]),
                                setData([]),
                                setOrderData([]),
                                loadShipDate(val.label)
                              )
                            }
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

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label
                        style={{ paddingTop: "10px" }}
                        className="control-label"
                      >
                        Date / Ship Date:{""}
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
                            options={shipDateOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedShipDate({
                                label: e.label,
                                value: e.label,
                              });
                              setSelectedBuyDate({ label: "", value: "" });
                              setBuyDateOption([]);
                              setSelectedProtoNo({ label: "", value: "" });
                              setProtoNoOption([]);
                              setSelectedSetCode({ label: "", value: "" });
                              setSetCodeOption([]);
                              setSelectedDestination({ label: "", value: "" });
                              setDestinationOption([]);
                              setData([]);
                              loadBuyDate(e.label);
                            }}
                            value={{
                              value: selectedShipDate.label,
                              label: selectedShipDate.label,
                            }}
                          />
                        )}
                        name="protono"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label">
                        Buy Date:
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
                              options={buyDateOption}
                              onChange={(e) => {
                                setSelectedBuyDate({
                                  label: e.label,
                                  value: e.label,
                                });
                                setSelectedProtoNo({ label: "", value: "" });
                                setProtoNoOption([]);
                                setSelectedSetCode({ label: "", value: "" });
                                setSetCodeOption([]);
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                });
                                setDestinationOption([]);
                                setData([]);
                                loadProtoNo(e.label);
                              }}
                              value={{
                                value: selectedBuyDate.value,
                                label: selectedBuyDate.label,
                              }}
                            />
                          )}
                          name="protono"
                          control={control}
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
                      <label className="control-label">Proto No:</label>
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
                            options={protoNoOption ? protoNoOption : []}
                            onChange={(val) => {
                              if (buyDateOption.length > 0) {
                                if (selectedBuyDate.label) {
                                  setSelectedProtoNo({
                                    label: val.label,
                                    value: val.value,
                                  });
                                  setSelectedSetCode({ label: "", value: "" });
                                  setSetCodeOption([]);
                                  setSelectedDestination({
                                    label: "",
                                    value: "",
                                  });
                                  setDestinationOption([]);
                                  setData([]);
                                  setOrderData([]);
                                  loadSetCode(val.value);
                                } else {
                                  toast.error(`Please select first Buy-Date`);
                                }
                              } else {
                                setSelectedProtoNo({
                                  label: val.label,
                                  value: val.value,
                                });
                                setSelectedSetCode({ label: "", value: "" });
                                setSetCodeOption([]);
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                });
                                setDestinationOption([]);
                                setData([]);
                                setOrderData([]);
                                loadSetCode(val.value);
                              }
                            }}
                            value={{
                              label: selectedProtoNo.label,
                              value: selectedProtoNo.value,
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
                      <label className="control-label">Set Code:</label>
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
                            options={setCodeOption}
                            onChange={(val) => {
                              if (protoNoOption.length > 0) {
                                if (selectedProtoNo.label) {
                                  setSelectedSetCode({
                                    label: val.label,
                                    value: val.value,
                                  });
                                  setSelectedDestination({
                                    label: "",
                                    value: "",
                                  });
                                  setDestinationOption([]);
                                  setData([]);
                                  setOrderData([]);
                                  loadDestination(val.value);
                                } else {
                                  toast.error(`Please select first Proto No`);
                                }
                              } else {
                                setSelectedSetCode({
                                  label: val.label,
                                  value: val.value,
                                });
                                setSelectedDestination({
                                  label: "",
                                  value: "",
                                });
                                setDestinationOption([]);
                                setData([]);
                                setOrderData([]);
                                loadDestination(val.value);
                              }
                            }}
                            value={{
                              label: selectedSetCode.label,
                              value: selectedSetCode.value,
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
                      <label className="control-label">Destination:</label>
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
                            options={destinationOption ? destinationOption : []}
                            onChange={(val) => {
                              if (setCodeOption.length > 0) {
                                if (selectedSetCode.label) {
                                  setSelectedDestination({
                                    label: val.label,
                                    value: val.value,
                                  });
                                  setData([]);
                                  setOrderData([]);
                                } else {
                                  toast.error(`Please select first Set Code`);
                                }
                              } else {
                                setSelectedDestination({
                                  label: val.label,
                                  value: val.value,
                                });
                                setData([]);
                                setOrderData([]);
                              }
                            }}
                            value={{
                              label: selectedDestination.label,
                              value: selectedDestination.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-row justify-content-end">
                    <div className="pull-right">
                      <button
                        className="btn btn-info"
                        style={{
                          borderRadius: "4px",
                        }}
                        type="button"
                        onClick={() => {
                          findShipDate();
                          setIsUpdateDisabled(false);
                        }}
                      >
                        <i className="fa fa-search"></i>Find
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={resetForm}
                        style={{
                          borderRadius: "4px",
                        }}
                      >
                        <i className="fa fa-repeat "> </i> Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row"></div>
            </div>
          </div>
        </div>
        {orderData.length > 0 && (
          <ul className="list-group">
            {orderData.length > 0 && (
              <li className="list-group-item list-group-item-info">
                <h4 className="list-group-item-heading">ORDER INFORMATION</h4>
                <div className="row">
                  <div className="col-md-11">
                    <MaterialTable
                      title="ORDER INFORMATION"
                      columns={columns}
                      data={orderData}
                      style={{
                        // whiteSpace: "pre",
                        overflowY: "auto",
                        textOverflow: "ellipsis",
                        minWidth: "300px",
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
                          height: 5,
                          width: 10,
                          fontSize: "12px",
                          overflow: "hidden",
                          textTransform: "uppercase",
                          paddingTop: "8px",
                          paddingBottom: "8px",
                        },
                        cellStyle: {
                          backgroundColor: "white",
                          color: "black",
                          height: "30px",
                          padding: "1px",
                        },
                        rowStyle: {
                          fontSize: "15px",
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        },
                        width: "300px",
                        minBodyWidth: "300px",
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </div>
                  <div className="col-md-1 text-right">
                    {orderData.length === 1 && tableSerials.length > 0 && (
                      <button
                        style={{ borderRadius: "4px" }}
                        type="button"
                        className="btn btn-primary"
                        disabled={isUpdateDisabled}
                        onClick={() => {
                          setIsUpdateDisabled(true);
                          updateShipDate();
                        }}
                      >
                        {" "}
                        Update
                      </button>
                    )}
                  </div>
                </div>
              </li>
            )}
            {orderData.length > 0 && (
              <li className="list-group-item list-group-item-danger">
                <h4 className="list-group-item-heading">
                  PRODUCTION AND FINISHING INFORMATION
                </h4>
                <div className="row mt-3">
                  <div className="col-md-12">
                    <MaterialTable
                      title="PRODUCTION AND FINISHING INFORMATION"
                      columns={columns1}
                      data={data.filter((item) => item.Sl !== 1)}
                      style={{
                        overflowY: "auto",
                        textOverflow: "ellipsis",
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
                          height: 5,
                          width: 10,
                          fontSize: "12px",
                          overflow: "hidden",
                          textTransform: "uppercase",
                          paddingTop: "8px",
                          paddingBottom: "8px",
                        },
                        cellStyle: {
                          height: "30px",
                          padding: "1px",
                        },
                        rowStyle: (rowData) => ({
                          fontSize: "15px",
                          border: "none",
                          height: "10px",
                          paddingLeft: "1px",
                          // backgroundColor:
                          //   orderData.length > 0
                          //     ? rowData.ShipDate !== orderData[0].ShipDate
                          //       ? "#FAA0A0"
                          //       : "white"
                          //     : "white",
                        }),
                        width: "600px",
                        maxBodyHeight: "600px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </div>
                </div>
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
export default ShipdateUpdate;
