import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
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
import makeAnimated from "react-select/animated";
import BenificiaryCompanyDropDown from "src/reusable/DropDown/BenificiaryCompanyDropDown";
import SeasonDropDown from "src/reusable/DropDown/SeasonDropDown";
import ColorDropDown from "src/reusable/DropDown/ColorDropDown";
// require("./styles2.css");

function CreateMasterPO() {
  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const schema = Yup.object().shape({});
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

  const [poOption, setpoOption] = useState(null);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: "" });
  const [finalPo, setFinalPo] = useState(null);
  const [finalModel, setFinalModel] = useState(null);
  const [iserror, setIserror] = useState(false);
  const [errorMessages, setErrorMessages] = useState([]);
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const [finalSeason, setFinalSeason] = useState(null);
  const [selectedFinalSeason, setSelectedFinalSeason] = useState({
    label: "",
    value: "",
  });

  const [captypeGroup, setCaptypeGroup] = useState(null);
  const [selectedCaptypeGroup, setSelectedCaptypeGroup] = useState({
    label: "",
    value: "",
  });

  const [finalCaptypeGroupOption, setFinalCaptypeGroupOption] = useState(null);
  const [selectedFinalCaptypeGroup, setSelectedFinalCaptypeGroup] = useState({
    label: "",
    value: "",
  });

  const [disableSubmit, setdisableSubmit] = useState(false);

  const [masterId, setMasterId] = useState(null);

  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);

  const [finalStyleOption, setFinalStyleOption] = useState(null);
  const [selectedFinalStyle, setSelectedFinalStyle] = useState({
    label: "",
    value: "",
  });

  const [setCode, setSetCode] = useState(null);
  const [finalSetCode, setFinalSetCode] = useState(null);

  const [selectedStyleList, setSelectedStyleList] = useState(null);
  const [selectedStyleNameList, setSelectedStyleNameList] = useState(null);

  const globalValue = useContext(GlobalValue);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [finalBuyerOption, setFinalBuyerOption] = useState();
  const [selectedFinalBuyer, setSelectedFinalBuyer] = useState({
    label: "",
    value: "",
  });

  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);

  const [selectedFinalOperation, setSelectedFinalOperation] = useState({
    label: "",
    value: "",
  });
  const [finalOperationValue, setFinalOperationValue] = useState(null);

  // const [data, setData] = useState([]);
  const [data, setData] = useState([]);

  const [colorOption, setColorOption] = useState(null);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });

  const [finalColorOption, setFinalColorOption] = useState(null);
  const [selectedFinalColor, setSelectedFinalColor] = useState({
    label: "",
    value: "",
  });

  const [modelOption, setModelOption] = useState(null);
  const [selectedModel, setSelectedModel] = useState({ label: "", value: "" });

  const [sizeOption, setSizeOption] = useState(null);
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [finalSizeOption, setFinalSizeOption] = useState(null);
  const [selectedFinalSize, setSelectedFinalSize] = useState({
    label: "",
    value: "",
  });

  const [itemNameOption, setItemNameOption] = useState(null);
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: "",
  });

  const [finalItemNameOption, setFianlItemNameOption] = useState(null);
  const [selectedFinalItemName, setSelectedFinalItemName] = useState({
    label: "",
    value: "",
  });

  const [itemNumberOption, setItemNumberOption] = useState(null);
  const [selectedItemNumber, setSelectedItemNumber] = useState({
    label: "",
    value: "",
  });
  const [finalItemNumber, setFinalItemNumber] = useState(null);

  const [orderRcvDateOption, setOrderRcvDateOption] = useState(null);
  const [selectedOrderRcvDate, setSelectedOrderRcvDate] = useState({
    label: "",
    value: "",
  });

  const [protoNoOption, setProtoNoOption] = useState(null);
  const [selectedProtoNo, setSelectedProtoNo] = useState({
    label: "",
    value: "",
  });

  const [shipDateOption, setShipDateOption] = useState(null);
  const [selectedShipDate, setSelectedShipDate] = useState({
    label: "",
    value: "",
  });
  const [deliveryPlaceOption, setDeliveryPlaceOption] = useState(null);
  const [selectedDeliveryPlace, setSelectedDeliveryPlace] = useState({
    label: "",
    value: "",
  });
  const [destinationCountryOption, setDestinationCountryOption] =
    useState(null);
  const [selectedDestinationCountry, setSelectedDestinationCountry] = useState({
    label: "",
    value: "",
  });
  const [destinationPlaceOption, setDestinationPlaceOption] = useState(null);
  const [selectedDestinationPlace, setSelectedDestinationPlace] = useState({
    label: "",
    value: "",
  });
  const [finalDestinationPlaceOption, setFinalDestinationPlaceOption] =
    useState(null);
  const [selectedFinalDestinationPlace, setSelectedFinalDestinationPlace] =
    useState({
      label: "",
      value: "",
    });
  const [finalDestinationCountryOption, setFinalDestinationCountryOption] =
    useState(null);
  const [selectedFinalDestinationCountry, setSelectedFinalDestinationCountry] =
    useState({
      label: "",
      value: "",
    });

  // down dropdown list states

  const [selectedFinalBuyerID, setSelectedFianlBuyerID] = useState();
  const [orderBuyDate, setOrderBuyDate] = useState("");
  const [orderCreationDate, setOrderCreationDate] = useState("");
  const [finalOrderQty, setFinalOrderQty] = useState();
  const [ehdShipDate, setEhdShipDate] = useState("");

  const [finalOrderTypeOptions, setFinalOrderTypeOptions] = useState(null);
  const [selectedFinalOrderType, setSelectedFinalOrderType] = useState({
    label: "",
    value: "",
  });
  const [finalBeneficaryNameOption, setFinalBenificiaryNameOption] =
    useState(null);
  const [selectedFinalBeneficaryName, setSelectedFinalBeneficaryName] =
    useState({
      label: "",
      value: "",
    });
  const [finalPortOfDeliveryOption, setFinalPortOfDeliveryOption] =
    useState(null);
  const [selectedFinalPortOfDelivery, setSelectedFinalPortOfDelivery] =
    useState({
      label: "",
      value: "",
    });

  const [finalPortOfDestinationOption, setFinalPortOfDestinationOption] =
    useState(null);
  const [selectedFinalPortOfDestination, setSelectedFinalPortOfDestination] =
    useState({
      label: "",
      value: "",
    });
  const [finalPortOfLoadingOption, setFinalPortOfLoadingOption] =
    useState(null);
  const [selectedFinalPortOfLoading, setSelectedFinalPortOfLoading] = useState({
    label: "",
    value: "",
  });

  const [finalAssignToOption, setFinalAssignToOption] = useState(null);
  const [selectedFinalAssignTo, setSelectedFinalAssignTo] = useState({
    label: "",
    value: "",
  });
  const [orderGroup, setOrderGroup] = useState("");
  const [finalPcCtn, setFinalPcCtn] = useState("");
  const [finalPcCtnSize, setFinalPcCtnSize] = useState("");
  const [finalProtoNo, setFinalProtoNo] = useState("");

  const [display, setDisplay] = useState(false);

  // end down dropdown list states

  const handleChangePo = (val) => {
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;

    setSelectedColor({ label: "", value: "" });
    setColorOption(null);
    setSelectedModel({ label: "", value: "" });
    setModelOption(null);
    instance
      .post(
        `master_po_management/get_po_management_color/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(val)}`
      )
      .then((res) => {
        setColorOption(res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_model/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(val)}`
      )
      .then((res) => {
        setModelOption(res.data.res);
      });
  };

  const handleChangeColor = (val) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;
    var po = selectedPo.label;

    setSelectedModel({ label: "", value: "" });
    setModelOption(null);
    return instance
      .post(
        `master_po_management/get_po_management_model_by_color/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(val)}`
      )
      .then((res) => {
        var result = res.data.res;
        result.forEach((data) => {
          setSelectedModel({ label: data.label, value: data.label });
        });
        // setSelectedModel({ label: result, value: result });
        // setModelOption(res.data.res);
        // setSelectedModel({})
      });
  };
  debugger;
  const loadSizeOptions = (color, model) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;
    var po = selectedPo.label;
    // var color = selectedColor.label ? selectedColor.label : "";
    // var model = selectedModel.label ? selectedModel.label : "";
    var color = color;
    var model = model;

    // setSelectedSize({ label: "", value: "" });
    // setSizeOption(null);
    return instance
      .post(
        `master_po_management/get_po_management_size/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}`
      )
      .then((res) => {
        setSizeOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const handleChangeSize = (val) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.label;
    var operation = selectedOperation.label;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var model = selectedModel.label;

    setSelectedItemName({ label: "", value: "" });
    setItemNameOption(null);

    setSelectedItemNumber({ label: "", value: "" });
    setItemNumberOption(null);

    setSelectedOrderRcvDate({ label: "", value: "" });
    setOrderRcvDateOption(null);

    setSelectedShipDate({ label: "", value: "" });
    setShipDateOption(null);

    setSelectedDeliveryPlace({ label: "", value: "" });
    setDeliveryPlaceOption(null);

    setSelectedDestinationCountry({ label: "", value: "" });
    setDestinationCountryOption(null);

    setSelectedDestinationPlace({ label: "", value: "" });
    setDestinationPlaceOption(null);

    instance
      .post(
        `master_po_management/get_po_management_item_name/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`
      )
      .then((res) => {
        setItemNameOption(res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_item_number/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`
      )
      .then((res) => {
        setItemNumberOption(res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_order_rcv_date/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        debugger;
        setOrderRcvDateOption(res.data.res);
        // console.log("rcv date: ", res.data.res[0].label);
      });

    instance
      .post(
        `master_po_management/get_po_management_proto_no/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        setProtoNoOption(res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_ship_date/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        setShipDateOption(res.data.res);
        console.log("ship date: ", res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_delivery_place/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        setDeliveryPlaceOption(res.data.res);
      });

    instance
      .post(
        `master_po_management/get_po_management_destination_country/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        setDestinationCountryOption(res.data.res);
      });
    instance
      .post(
        `master_po_management/get_po_management_destination_place/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(operation)}/${
                  encodeURIComponent(po)}/${
                    encodeURIComponent(color)}/${
                      encodeURIComponent(model)}/${
                        encodeURIComponent(val)}`)
      .then((res) => {
        setDestinationPlaceOption(res.data.res);
      });
  };


  const handleChangeOperation = (val) => {
    debugger;
    var buyer = selectedBuyer.value;
    var season = selectedSeason.value;
    var style = selectedStyle.value;

    // setSelectedColor({ label: "", value: "" });
    // setColorOption(null);
    // return instance
    //   .post(`Common/get_order_group/${buyer}/${season}/${style}/${val}`)
    //   .then((res) => {
    //     setOrderGroupOption(res.data.res);
    //   });
  };
  const loadPoOptions = (val) => {
    return instance
      .post(
        `Common/PObyBuyerSeasonStyle/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(val)}`
      )
      .then((res) => {
        setpoOption(res.data.res);
      });
  };

  useEffect(() => {
    // const reloadCount = localStorage.getItem("createmasterpo");
    // if (reloadCount < 1) {
    //   localStorage.setItem("createmasterpo", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("createmasterpo");
    // }
    loadBuyerOptions();
    loadFinalBenificiaryNameOptions();
    loadFinalBuyerOptions();
    loadFinalColorOptions();
    loadOrderTypeOptions();
    loadFinalDestinationPlaceOptions();
    loadFinalDestinationCountryOptions();
    loadCompanyOptions();
    loadPortOfDeliveryOptions();
    loadPortOfLoadingOptions();
    loadPortOfDestinationOptions();
    loadfinalCaptypeGroupOptions();
  }, []);

  const handleSelectChange = (row) => {
    row.forEach((dt) => {
      if (dt.tableData.checked == true) {
        console.log("checked: ", dt.tableData.checked);
        setDisplay(true);
        handleChangeFinalBuyer(data[0].buyerId);
        handleChangeFinalStyle(data[0].styleId);

        setSelectedFinalBuyer({
          label: data[0].buyer,
          value: data[0].buyerId,
        });
        setSelectedFinalBeneficaryName({
          label: data[0].company,
          value: data[0].companyId,
        });

        setSelectedFinalCaptypeGroup({
          label: data[0].captype,
          value: data[0].captypeGroupId,
        });
        setSelectedFinalSeason({
          label: data[0].season,
          value: data[0].seasonId,
        });

        setSelectedFinalDestinationCountry({
          label: data[0].destinationCountry,
          value: data[0].destinationCountryId,
        });
        setSelectedFinalDestinationPlace({
          label: data[0].destinationPlace,
          value: data[0].destinationPlaceId,
        });
        setFinalModel(data[0].model);

        setSelectedFinalOrderType({
          label: data[0].orderTypeName,
          value: data[0].orderTypeId,
        });

        setFinalPcCtn(data[0].pcCtn);
        setOrderGroup(data[0].orderGroup);
        setEhdShipDate(data[0].shipDate);
        setOrderBuyDate(data[0].orderRcvDate);
        setOrderCreationDate(data[0].orderCreationDate);
        setSelectedFinalAssignTo({ label: data[0].assignTo });

        setSelectedFinalStyle({
          label: data[0].style,
          value: data[0].styleId,
        });

        setSelectedFinalOperation({
          label: data[0].operation,
          value: data[0].operationId,
        });
        setSelectedFinalItemName({
          label: data[0].itemName,
          value: data[0].itemId,
        });
        setSelectedFinalColor({
          label: data[0].color,
          value: data[0].colorId,
        });
        setSelectedFinalSize({
          label: data[0].size,
          value: data[0].sizeId,
        });
        setFinalItemNumber(data[0].itemNumber);
      } else if (
        dt.tableData.checked == false ||
        dt.tableData.checked == undefined ||
        dt.tableData.checked == "undefined"
      ) {
        setDisplay(false);
      } else {
        console.log("Unchecked: ", dt.tableData.checked);
        setDisplay(false);
      }
    });
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeStyle = (value) => {
    setDisplay(false);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    // var styleid = value.map(function (item) {
    //     return item["value"];
    //   });
    //    var styleGrp = styleid.toString();

    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = value;

    instance
      .post(
        `Common/get_po_operation_by_buyer_season_style/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => setOperationValue(res.data.res));
  };

  const loadStyleOptions = (ses, cap, search) => {
    var season = ses == undefined || ses == "" ? 0 : ses;
    var captype = cap == undefined || cap == "" ? 0 : cap;

    return instance
      .post(
        `Common/get_style_buyer_season_captype/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(captype)}/${
                encodeURIComponent(search)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadCaptypeOptions = (val) => {
    return instance
      .post(
        `Common/get_capType_group_by_buyer_season/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(val)}`
      )
      .then((res) => setCaptypeGroup(res.data.res));
  };

  const activeFindButton = () => {
    debugger;
    if (
      selectedBuyer.value &&
      selectedSeason.value &&
      selectedStyle[0].value &&
      selectedOperation.value
    ) {
      return true;
    } else {
      return false;
    }
  };

  function calbill(date) {
    const [day, month, year] = date.split("-");
    const dateObj = { month, day, year };

    return year + "-" + month + "-" + day;
  }

  const handleChangeBuyer = (value) => {
    setDisplay(false);
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

  // down side dropdown
  const loadFinalBenificiaryNameOptions = () => {
    return instance.post("Common/GetDropDownBenificiaryCompany").then((res) => {
      setFinalBenificiaryNameOption(res.data.res);
    });
  };
  const loadFinalBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setFinalBuyerOption(res.data.res));
  };
  const handleChangeFinalBuyer = (value) => {
    var buyerId = value ? value : null;
    setSelectedFinalStyle({ label: "", value: "" });
    setFinalStyleOption(null);

    setSelectedFianlBuyerID(value);

    setSelectedFinalOperation({ label: "", value: "" });
    setFinalOperationValue(null);
    setSelectedFinalSize({ label: "", value: "" });
    setFinalSizeOption(null);
    setSelectedFinalItemName({ label: "", value: "" });
    setFianlItemNameOption(null);

    return (
      instance
        .post(`Common/GetDropDownSeasonByBuyerID/${
          encodeURIComponent(buyerId)}`)
        // .post(`Common/GetDropDownSeason`)
        .then((res) => {
          // loadStyleOption(buyerId);
          setFinalSeason(res.data.res);
          loadFinalStyleOptions(buyerId);
        })
    );
  };

  // const loadSeasonFinalOptions = () => {
  //   return instance.post("Common/GetDropDownSeason").then((res) => {
  //     var result = res.data.res;
  //   });
  // };
  // const loadSeasonFianlOptionsByID = (buyerid) => {
  //   return instance
  //     .post(`Common/GetDropDownSeasonByBuyerID/${buyerid}`)
  //     .then((res) => {
  //       var result = res.data.res;
  //     });
  // };

  const loadFinalStyleOptions = (id) => {
    if (id) {
      return instance
        .post(`Common/GetDropDownStylebyBuyerId/${id}`)
        .then((res) => {
          setFinalStyleOption(res.data.res);
          // console.log("style : ", res.data.res);
        });
    }
  };

  const handleChangeFinalStyle = (value) => {
    setSelectedFinalOperation({ label: "", value: "" });
    setFinalOperationValue(null);
    setSelectedFinalSize({ label: "", value: "" });
    setFinalSizeOption(null);
    setSelectedFinalItemName({ label: "", value: "" });
    setFianlItemNameOption(null);

    var styleid = value;

    instance
      .post(
        `master_po_management/get_po_management_operation_by_style_id/${
          encodeURIComponent(styleid)}`
      )
      .then((res) => {
        setFinalOperationValue(res.data.res);
        loadItemOptions(styleid);
      });

    instance
      .post(
        `master_po_management/get_po_management_size_by_style_id/${
          encodeURIComponent(styleid)}`
      )
      .then((res) => {
        var result = res.data.res;
        // result.forEach((size) => {
        //   setFinalSizeOption(size);
        //   console.log(size);
        // });
        setFinalSizeOption(res.data.res);
        console.log(res.data.res);

        // loadItemOptions(styleid);
      });
  };

  const loadFinalColorOptions = () => {
    return instance.post("Common/GetDropDownColor").then((res) => {
      setFinalColorOption(res.data.res);
      // console.log("color", res.data.res);
    });
  };
  const loadItemOptions = (id) => {
    return instance
      .post(`Common/GetDropDownItemByStyleId/${
        encodeURIComponent(id)}`)
      .then((res) => {
        // reset({ itemddl: "" });
        // setItemNameValue({ label: "", value: "" });
        setFianlItemNameOption(res.data.res);
        // console.log("item name:", res.data.res);
      });
  };

  const loadOrderTypeOptions = () => {
    return instance
      .post("Common/GetDropDownOrderType")
      .then((res) => setFinalOrderTypeOptions(res.data.res));
  };

  const loadFinalDestinationPlaceOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationPlace")
      .then((res) => setFinalDestinationPlaceOption(res.data.res));
  };

  const loadFinalDestinationCountryOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationCountry")
      .then((res) => setFinalDestinationCountryOption(res.data.res));
  };
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setFinalAssignToOption(res.data.res));
  };

  const loadPortOfDestinationOptions = () => {
    return instance
      .post("master_po_management/get_po_management_port_of_destination")
      .then((res) => {
        setFinalPortOfDestinationOption(res.data.res);
      });
  };
  const loadPortOfLoadingOptions = () => {
    return instance
      .post("master_po_management/get_po_management_port_of_loading")
      .then((res) => {
        setFinalPortOfLoadingOption(res.data.res);
      });
  };
  const loadPortOfDeliveryOptions = () => {
    return instance
      .post("master_po_management/get_po_management_port_of_delivery")
      .then((res) => {
        setFinalPortOfDeliveryOption(res.data.res);
      });
  };

  const loadfinalCaptypeGroupOptions = () => {
    return instance
      .post("master_po_management/get_po_management_captype_group_name")
      .then((res) => {
        setFinalCaptypeGroupOption(res.data.res);
      });
  };

  // end down side dropdown

  debugger;
  const loadMasterPoList = (e) => {
    //debugger;
    const getMasterData = {};
    if (
      selectedBuyer.value &&
      selectedSeason.label &&
      selectedStyle.label &&
      selectedOperation.label &&
      selectedPo.label &&
      selectedSize.label
    ) {
      getMasterData.buyerId = selectedBuyer.value.toString();
      getMasterData.season = selectedSeason.value.toString();
      getMasterData.captype = selectedCaptypeGroup.label
        ? selectedCaptypeGroup.label
        : "0";
      getMasterData.style = selectedStyle.label;
      getMasterData.operation = selectedOperation.label;
      getMasterData.po = selectedPo.label;
      getMasterData.color = selectedColor.label ? selectedColor.label : "0";
      getMasterData.model = selectedModel.label ? selectedModel.label : "0";
      getMasterData.size = selectedSize.label;
      getMasterData.itemname = selectedItemName.label
        ? selectedItemName.label
        : "";
      getMasterData.itemNumber = selectedItemNumber.label
        ? selectedItemNumber.label
        : "0";
      getMasterData.orderRcvDate = selectedOrderRcvDate.label
        ? selectedOrderRcvDate.label
        : "0";
      getMasterData.protoNo = selectedProtoNo.label
        ? selectedProtoNo.label
        : "0";
      getMasterData.shipDate = selectedShipDate.label
        ? selectedShipDate.label
        : "0";
      getMasterData.deliveryplace = selectedDeliveryPlace.value
        ? selectedDeliveryPlace.value.toString()
        : "0";
      getMasterData.destinationcountry = selectedDestinationCountry.value
        ? selectedDestinationCountry.value.toString()
        : "0";
      getMasterData.destinationplace = selectedDestinationPlace.value
        ? selectedDestinationPlace.value.toString()
        : "0";
      getMasterData.setCodes = setCode ? setCode : "0";

      const getData = { ...getMasterData, ...globalValue };
      debugger;
      console.log(getData);
      return (
        instance
          // .post(
          //   `master_po_management/get_master_po_list/${buyerId}/${season}/${captype}/${style}/${operation}/${po}/${color}/${model}/${size}/
          // ${itemname}/${itemNumber}/${orderRcvDate}/${protoNo}/${shipDate}/${deliveryplace}/${destinationcountry}/${destinationplace}/${setCodes}`

          .post(
            "master_po_management/get_master_po_list",
            JSON.stringify(getData)
          )
          .then((res) => {
            if (res.data.res) {
              var result = JSON.parse(res.data.res);
              setData(result);
              console.log(result);
            } else {
              //setData([]);
              toast.error("No Data Found!!!");
            }
          })
      );
    } else {
      toast.error(`Please Select All Required Fields!!`);
    }
  };
  // submitMasterPoDetails

  debugger;
  const submitMasterPoDetails = (e) => {
    if (
      selectedFinalBeneficaryName.label &&
      selectedFinalBuyer.label &&
      selectedFinalSeason.label &&
      selectedFinalStyle.label &&
      selectedFinalOperation.label &&
      finalPo &&
      selectedFinalSize.label &&
      selectedFinalItemName.label &&
      finalOrderQty > 0 &&
      ehdShipDate &&
      selectedFinalOrderType.label &&
      selectedFinalAssignTo.label
    ) {
      if (selectedFinalColor.label || finalModel) {
        const masterData = {};
        masterData.Id = 0;
        masterData.referenceId = data[0].id;
        masterData.benificiarycompanyId = selectedFinalBeneficaryName.value
          ? selectedFinalBeneficaryName.value
          : 0;
        masterData.benificiarycompany = selectedFinalBeneficaryName.label;
        masterData.buyerId = selectedFinalBuyer.value
          ? selectedFinalBuyer.value
          : 0;
        masterData.buyerName = selectedFinalBuyer.label;
        masterData.seasonId = selectedFinalSeason.value
          ? selectedFinalSeason.value
          : 0;
        masterData.seasonName = selectedFinalSeason.label;
        masterData.captypeId = selectedFinalCaptypeGroup.value
          ? selectedFinalCaptypeGroup.value
          : 0;
        masterData.captypeName = selectedFinalCaptypeGroup.label;
        masterData.styleId = selectedFinalStyle.value
          ? selectedFinalStyle.value
          : 0;
        masterData.styleName = selectedFinalStyle.label;
        masterData.operationId = selectedFinalOperation.value
          ? selectedFinalOperation.value
          : 0;
        masterData.operationName = selectedFinalOperation.label;
        masterData.extractionPo = data[0].poNo;
        masterData.po = finalPo;
        masterData.colorId = selectedFinalColor.value
          ? selectedFinalColor.value
          : 0;
        masterData.colorName = selectedFinalColor.label;
        masterData.model = finalModel;
        masterData.sizeId = selectedFinalSize.value
          ? selectedFinalSize.value
          : 0;
        masterData.sizeName = selectedFinalSize.label;
        masterData.itemId = selectedFinalItemName.value
          ? selectedFinalItemName.value
          : 0;
        masterData.itemname = selectedFinalItemName.label;
        masterData.itemNumber = finalItemNumber;
        masterData.buyDate = orderBuyDate ? orderBuyDate : null;
        masterData.orderCreateDate = orderCreationDate
          ? orderCreationDate
          : null;
        masterData.orderGrp = orderGroup;
        masterData.proto = finalProtoNo;

        masterData.orderQty = finalOrderQty ? parseInt(finalOrderQty) : 0;
        masterData.shipDate = ehdShipDate ? ehdShipDate : null;
        masterData.orderTypeId = selectedFinalOrderType.value
          ? selectedFinalOrderType.value
          : 0;
        masterData.orderType = selectedFinalOrderType.label;
        masterData.PcCtn = finalPcCtn ? parseInt(finalPcCtn) : 0;
        masterData.PcCtnSize = finalPcCtnSize;

        masterData.destinationcountryId = selectedFinalDestinationCountry.value
          ? selectedFinalDestinationCountry.value
          : 0;
        masterData.destinationcountry = selectedFinalDestinationCountry.label;
        masterData.destinationplaceId = selectedFinalDestinationPlace.value
          ? selectedFinalDestinationPlace.value
          : 0;
        masterData.destinationplace = selectedFinalDestinationPlace.label;
        masterData.portOfDeliveryId = selectedFinalPortOfDelivery.value
          ? selectedFinalPortOfDelivery.value
          : 0;
        masterData.portOfDelivery = selectedFinalPortOfDelivery.label;
        masterData.portOfLoadingId = selectedFinalPortOfLoading.value
          ? selectedFinalPortOfLoading.value
          : 0;
        masterData.portOfLoading = selectedFinalPortOfLoading.label;
        masterData.portOfDestinationId = selectedFinalPortOfDestination.value
          ? selectedFinalPortOfDestination.value
          : 0;
        masterData.portOfDestination = selectedFinalPortOfDestination.label;
        masterData.assigntoId = selectedFinalAssignTo.value
          ? selectedFinalAssignTo.value
          : 0;
        masterData.assignto = selectedFinalAssignTo.label;
        masterData.setCode = finalSetCode;
        var remainingOrderQty;
        data.forEach((data) => {
          remainingOrderQty =
            parseInt(data.orderQty) - parseInt(masterData.orderQty);
        });

        masterData.remainingOrderQty = remainingOrderQty
          ? remainingOrderQty
          : 0;

        var remainingBalanceQty;
        data.forEach((data) => {
          remainingBalanceQty =
            parseInt(data.balanceQty) - parseInt(masterData.orderQty);
        });

        masterData.remainingBalanceQty = remainingBalanceQty
          ? remainingBalanceQty
          : 0;
        const master = { ...masterData, ...globalValue };

        instance
          .post(
            "master_po_management/CreateUpdateMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            console.log("set data ", data);
            toast.success("Successfully Saved");
            // loadMasterPoList();
            data[0].orderQty = masterData.remainingOrderQty;
            data[0].balanceQty = masterData.remainingBalanceQty;
            resetFinalForm();
            data[0].tableData.checked = false;
            // resetForm();

            // const dataUpdate = [...data];
            // setData([...dataUpdate]);
            setData([...data]);
            setDisplay(false);

            console.log("set data ", data);
          });
      } else {
        // document.getElementById("finalmodel").style.borderBottomColor = "red";
        toast.error("Please Select Either Color or Enter Model");
      }
    } else {
      toast.error("Please Select All The Required Fields");
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Id",
      field: "id",
      hidden: true,
    },

    {
      title: "Company",
      field: "company",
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
      title: "Cap type",
      field: "captype",
    },
    {
      title: "Style",
      field: "style",
    },

    {
      title: "Operation",
      field: "operation",
    },
    {
      title: "Po",
      field: "poNo",
    },

    {
      title: "Color",
      field: "color",
    },
    {
      title: "Model",
      field: "model",
    },
    {
      title: "Size",
      field: "size",
    },
    {
      title: "Order Qty",
      field: "orderQty",
    },

    {
      title: "Issue Qty",
      field: "issueQty",
    },
    {
      title: "Balance Qty",
      field: "balanceQty",
    },
    {
      title: "Item Name",
      field: "itemName",
    },
    {
      title: "Item Number",
      field: "itemNumber",
    },
    {
      title: "Order Received Date / Buy Date",
      field: "orderRcvDate",
    },
    {
      title: "Order Creation Date",
      field: "orderCreationDate",
    },
    {
      title: "Order Group",
      field: "orderGroup",
    },
    {
      title: "Proto No.",
      field: "protoNo",
    },

    {
      title: "EHD/CRD/Shipment Date",
      field: "shipDate",
    },
    {
      title: "Order Type",
      field: "orderTypeName",
    },
    {
      title: "Pc/Carton",
      field: "pcCtn",
    },
    {
      title: "Packing/Carton Size",
      field: "pkngCtnSize",
    },
    {
      title: "Destination Place",
      field: "destinationPlace",
    },
    {
      title: "Destination Country",
      field: "destinationCountry",
    },
    {
      title: "Port Of Destination",
      field: "portOfDestination",
    },
    {
      title: "Port Of Loading",
      field: "portOfLoadingName",
    },
    {
      title: "Port Of Delivery",
      field: "portOfDelivery",
    },
    {
      title: "Assign To",
      field: "assignTo",
    },
  ];

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });

    setSeason([]);
    setSelectedSeason({ label: "", value: "" });

    setCaptypeGroup([]);
    setSelectedCaptypeGroup({
      label: "",
      value: "",
    });

    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });

    setOperationValue([]);
    setSelectedOperation({ label: "", value: "" });

    setpoOption([]);
    setSelectedPo({ label: "", value: "" });

    setColorOption([]);
    setSelectedColor({ label: "", value: "" });

    setModelOption([]);
    setSelectedModel({ label: "", value: "" });

    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    setItemNameOption([]);
    setSelectedItemName({ label: "", value: "" });

    setItemNumberOption([]);
    setSelectedItemNumber({ label: "", value: "" });

    setOrderRcvDateOption([]);
    setSelectedOrderRcvDate({ label: "", value: "" });

    setProtoNoOption([]);
    setSelectedProtoNo({ label: "", value: "" });

    setShipDateOption([]);
    setSelectedShipDate({ label: "", value: "" });

    setDeliveryPlaceOption([]);
    setSelectedDeliveryPlace({ label: "", value: "" });

    setDestinationCountryOption([]);
    setSelectedDestinationCountry({ label: "", value: "" });

    setDestinationPlaceOption([]);
    setSelectedDestinationPlace({ label: "", value: "" });

    loadBuyerOptions();
    setData([]);
    setDisplay(false);
    resetFinalForm();
  };

  const resetFinalForm = () => {
    setSelectedFinalBeneficaryName({ label: "", value: "" });
    setFinalBenificiaryNameOption([]);

    setSelectedFinalBuyer({ label: "", value: "" });
    setFinalBuyerOption([]);

    setSelectedFinalSeason({ label: "", value: "" });
    setFinalSeason([]);

    setSelectedFinalCaptypeGroup({ label: "", value: "" });
    setFinalCaptypeGroupOption([]);

    setSelectedFinalStyle({ label: "", value: "" });
    setFinalStyleOption([]);

    setSelectedFinalOperation({ label: "", value: "" });
    setFinalOperationValue([]);

    setFinalPo("");

    setSelectedFinalColor({ label: "", value: "" });
    setFinalColorOption([]);

    setFinalModel("");

    setSelectedFinalSize({ label: "", value: "" });
    setFinalSizeOption([]);

    setSelectedFinalItemName({ label: "", value: "" });
    setFianlItemNameOption([]);

    setFinalItemNumber("");

    setOrderBuyDate("");
    setOrderCreationDate("");

    setOrderGroup("");
    setFinalProtoNo("");
    setFinalOrderQty("");

    setEhdShipDate("");

    setSelectedFinalOrderType({ label: "", value: "" });
    setFinalOrderTypeOptions([]);

    setFinalPcCtn("");
    setFinalPcCtnSize("");

    setSelectedFinalDestinationPlace({ label: "", value: "" });
    setFinalDestinationPlaceOption([]);

    setSelectedFinalDestinationCountry({ label: "", value: "" });
    setFinalDestinationCountryOption([]);

    setSelectedFinalPortOfDelivery({ label: "", value: "" });
    setFinalPortOfDeliveryOption([]);

    setSelectedFinalPortOfLoading({ label: "", value: "" });
    setFinalPortOfLoadingOption([]);

    setSelectedFinalPortOfDestination({ label: "", value: "" });
    setFinalPortOfDestinationOption([]);

    setSelectedFinalAssignTo({ label: "", value: "" });
    setFinalAssignToOption([]);

    loadFinalBenificiaryNameOptions();
    loadFinalBuyerOptions();
    loadFinalColorOptions();
    loadOrderTypeOptions();
    loadFinalDestinationPlaceOptions();
    loadFinalDestinationCountryOptions();
    loadCompanyOptions();
    loadPortOfDeliveryOptions();
    loadPortOfLoadingOptions();
    loadPortOfDestinationOptions();
    loadfinalCaptypeGroupOptions();

    setDisplay(false);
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
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle([]);
                            setSelectedPo({ label: "", value: "" });
                            setpoOption([]);
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });
                            setData([]);
                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });

                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            setModelOption([]);
                            setSelectedModel({ label: "", value: "" });

                            setCaptypeGroup([]);
                            setSelectedCaptypeGroup({ label: "", value: "" });

                            setItemNameOption([]);
                            setSelectedItemName({ label: "", value: "" });

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });

                            setOrderRcvDateOption([]);
                            setSelectedOrderRcvDate({ label: "", value: "" });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

                            setDeliveryPlaceOption([]);
                            setSelectedDeliveryPlace({
                              label: "",
                              value: "",
                            });

                            setDestinationCountryOption([]);
                            setSelectedDestinationCountry({
                              label: "",
                              value: "",
                            });

                            setDestinationPlaceOption([]);
                            setSelectedDestinationPlace({
                              label: "",
                              value: "",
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
                              loadStyleOptions(e.value, 0, 0);
                              loadCaptypeOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle([]);
                              setCaptypeGroup([]);
                              setSelectedCaptypeGroup({ label: "", value: "" });
                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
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
                    <label className="col-md-4  control-label">
                      Cap Type :
                    </label>
                    <div className="col-md-7 ">
                      <Controller
                        control={control}
                        name="season"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={captypeGroup}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCaptypeGroup({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyleOptions(
                                selectedSeason.value,
                                e.value,
                                0
                              );
                              setStyleOption([]);
                              setSelectedStyle([]);

                              setSelectedPo({ label: "", value: "" });
                              setpoOption([]);
                              setOperationValue([]);
                              setSelectedOperation({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

                              setModelOption([]);
                              setSelectedModel({ label: "", value: "" });

                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });

                              setItemNameOption([]);
                              setSelectedItemName({ label: "", value: "" });

                              setItemNumberOption([]);
                              setSelectedItemNumber({ label: "", value: "" });

                              setOrderRcvDateOption([]);
                              setSelectedOrderRcvDate({ label: "", value: "" });

                              setProtoNoOption([]);
                              setSelectedProtoNo({ label: "", value: "" });

                              setShipDateOption([]);
                              setSelectedShipDate({ label: "", value: "" });

                              setDeliveryPlaceOption([]);
                              setSelectedDeliveryPlace({
                                label: "",
                                value: "",
                              });

                              setDestinationCountryOption([]);
                              setSelectedDestinationCountry({
                                label: "",
                                value: "",
                              });

                              setDestinationPlaceOption([]);
                              setSelectedDestinationPlace({
                                label: "",
                                value: "",
                              });

                              setData([]);
                            }}
                            value={{
                              value: selectedCaptypeGroup.value,
                              label: selectedCaptypeGroup.label,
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
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              handleChangeStyle(val.value),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              setSelectedPo({ label: "", value: "" }),
                              setpoOption([]),

                              loadPoOptions(val.value),

                              setData([])
                            );
                            setOperationValue([]);
                            setSelectedOperation({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });

                            setModelOption([]);
                            setSelectedModel({ label: "", value: "" });

                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });

                            setItemNameOption([]);
                            setSelectedItemName({ label: "", value: "" });

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });

                            setOrderRcvDateOption([]);
                            setSelectedOrderRcvDate({ label: "", value: "" });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

                            setDeliveryPlaceOption([]);
                            setSelectedDeliveryPlace({
                              label: "",
                              value: "",
                            });

                            setDestinationCountryOption([]);
                            setSelectedDestinationCountry({
                              label: "",
                              value: "",
                            });

                            setDestinationPlaceOption([]);
                            setSelectedDestinationPlace({
                              label: "",
                              value: "",
                            });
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
            </div>

            <div className="form-row">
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
                              handleChangeOperation(val.value),
                              //   getColor(val.label),
                              //   getSMV(val.label),
                              setSelectedOperation({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedOperation.label,
                            value: selectedOperation.value,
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
                    <label className="control-label required">PO:</label>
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
                          onChange={(val) => {
                            onChange(
                              (val.label, val.value),
                              handleChangePo(val.label),

                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setColorOption([]),
                              setSelectedColor({ label: "", value: "" }),

                              setData([])
                            );

                            setModelOption([]);
                            setSelectedModel({ label: "", value: "" });

                            setSizeOption([]);
                            setSelectedSize({ label: "", value: "" });

                            setItemNameOption([]);
                            setSelectedItemName({ label: "", value: "" });

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });

                            setOrderRcvDateOption([]);
                            setSelectedOrderRcvDate({ label: "", value: "" });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

                            setDeliveryPlaceOption([]);
                            setSelectedDeliveryPlace({
                              label: "",
                              value: "",
                            });

                            setDestinationCountryOption([]);
                            setSelectedDestinationCountry({
                              label: "",
                              value: "",
                            });

                            setDestinationPlaceOption([]);
                            setSelectedDestinationPlace({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            label: selectedPo.label,
                            value: selectedPo.value,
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
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              handleChangeColor(val.label),
                              loadSizeOptions(val.label, 0),
                              setSelectedColor({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            );
                            setSelectedSize({ label: "", value: "" });

                            setItemNameOption([]);
                            setSelectedItemName({ label: "", value: "" });

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });

                            setOrderRcvDateOption([]);
                            setSelectedOrderRcvDate({ label: "", value: "" });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

                            setDeliveryPlaceOption([]);
                            setSelectedDeliveryPlace({
                              label: "",
                              value: "",
                            });

                            setDestinationCountryOption([]);
                            setSelectedDestinationCountry({
                              label: "",
                              value: "",
                            });

                            setDestinationPlaceOption([]);
                            setSelectedDestinationPlace({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            label: selectedColor ? selectedColor.label : "",
                            value: selectedColor ? selectedColor.label : "",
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
                    <label className="control-label required">Model:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="model"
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
                          options={modelOption ? modelOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              // handleChangeModel(val.label),
                              loadSizeOptions(0, val.label),
                              setSelectedModel({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedModel ? selectedModel.label : "",
                            value: selectedModel ? selectedModel.label : "",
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
                      name="size"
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
                          options={sizeOption ? sizeOption : []}
                          onChange={(val) => {
                            onChange(
                              (val.value, val.label),
                              handleChangeSize(val.label),
                              setSelectedSize({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            );

                            setItemNameOption([]);
                            setSelectedItemName({ label: "", value: "" });

                            setItemNumberOption([]);
                            setSelectedItemNumber({ label: "", value: "" });

                            setOrderRcvDateOption([]);
                            setSelectedOrderRcvDate({ label: "", value: "" });

                            setProtoNoOption([]);
                            setSelectedProtoNo({ label: "", value: "" });

                            setShipDateOption([]);
                            setSelectedShipDate({ label: "", value: "" });

                            setDeliveryPlaceOption([]);
                            setSelectedDeliveryPlace({
                              label: "",
                              value: "",
                            });

                            setDestinationCountryOption([]);
                            setSelectedDestinationCountry({
                              label: "",
                              value: "",
                            });

                            setDestinationPlaceOption([]);
                            setSelectedDestinationPlace({
                              label: "",
                              value: "",
                            });
                          }}
                          value={{
                            label: selectedSize.label ? selectedSize.label : "",
                            value: selectedSize.value ? selectedSize.value : "",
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
                    <label className="control-label">Item Name:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemName"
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
                          options={itemNameOption ? itemNameOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedItemName({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedItemName.label
                              ? selectedItemName.label
                              : "",
                            value: selectedItemName.value
                              ? selectedItemName.value
                              : "",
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
                    <label className="control-label">Item Number:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="itemNumber"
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
                          options={itemNumberOption ? itemNumberOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedItemNumber({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedItemNumber.label
                              ? selectedItemNumber.label
                              : "",
                            value: selectedItemNumber.value
                              ? selectedItemNumber.value
                              : "",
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
                    <label className="control-label">Order Rcv Date:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="orderReceiveDate"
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
                          options={orderRcvDateOption ? orderRcvDateOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedOrderRcvDate({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedOrderRcvDate.label
                              ? selectedOrderRcvDate.label
                              : "",
                            value: selectedOrderRcvDate.value
                              ? selectedOrderRcvDate.value
                              : "",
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
                    <label className="control-label">Proto No:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="proto"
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
                          options={protoNoOption ? protoNoOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedProtoNo({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedProtoNo.label
                              ? selectedProtoNo.label
                              : "",
                            value: selectedProtoNo.value
                              ? selectedProtoNo.value
                              : "",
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
                    <label className="control-label">Ehd/ShipDate:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="ehdship"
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
                          options={shipDateOption ? shipDateOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedShipDate({
                                label: val.label,
                                value: val.label,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedShipDate.label
                              ? selectedShipDate.label
                              : "",
                            value: selectedShipDate.label
                              ? selectedShipDate.label
                              : "",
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
                    <label className="control-label">Delivery Place:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="deliveryPlc"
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
                          options={
                            deliveryPlaceOption ? deliveryPlaceOption : []
                          }
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedDeliveryPlace({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedDeliveryPlace
                              ? selectedDeliveryPlace.label
                              : "",
                            value: selectedDeliveryPlace.value
                              ? selectedDeliveryPlace.value
                              : "",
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
                    <label className="control-label">
                      Destination Country:
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="destinationCntry"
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
                          options={
                            destinationCountryOption
                              ? destinationCountryOption
                              : []
                          }
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedDestinationCountry({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedDestinationCountry.label
                              ? selectedDestinationCountry.label
                              : "",
                            value: selectedDestinationCountry.value
                              ? selectedDestinationCountry.value
                              : "",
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
                    <label className="control-label">Destination Place:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="destinationPlc"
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
                          options={
                            destinationPlaceOption ? destinationPlaceOption : []
                          }
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedDestinationPlace({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([])
                            )
                          }
                          value={{
                            label: selectedDestinationPlace.label
                              ? selectedDestinationPlace.label
                              : "",
                            value: selectedDestinationPlace
                              ? selectedDestinationPlace.value
                              : "",
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label ">Set Code</label>
                    <div className="col-md-7 ">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="setCode"
                        id="setCode"
                        //min="0"
                        //step="1"
                        value={setCode}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setSetCode(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-primary"
                    onClick={loadMasterPoList}
                  >
                    <i className="fa fa-search"> </i> Find
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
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
          </div>{" "}
        </div>{" "}
      </div>
      {/* Grid  */}
      <div>
        {data && data.length > 0 && (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="Po List"
                // onChange={handleRowClick}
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
                //   maxBodyHeight: "300px",

                //   selection: true,
                // }}
                style={{
                  whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: true,
                  showTitle: false,
                  toolbar: false,
                  search: false,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    fontSize: "16px",
                    overflow: "hidden",
                  },
                  cellStyle: {
                    backgroundColor: "#05AABE",
                    color: "#fff",
                    height: "15px",
                    padding: "1px",
                    textAlign: "center",
                  },
                  rowStyle: {
                    fontSize: "13px",
                    border: "none",
                    height: "10px",
                    padding: "1px",
                  },
                  width: "600px",
                  maxBodyHeight: "500px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
        )}
      </div>
      {display && (
        <div className="card mt-3">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row pt-2">
                {/* Beneficiary Name  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Beneficiary Name:
                      </label>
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
                            options={
                              finalBeneficaryNameOption
                                ? finalBeneficaryNameOption
                                : null
                            }
                            onChange={(e) => {
                              onChange(e.label);
                              // handleChangeFinalBuyer(e.value);

                              setSelectedFinalBeneficaryName({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedFinalBeneficaryName.value,
                              label: selectedFinalBeneficaryName.label,
                            }}
                          />
                        )}
                        name="beneficiaryname"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                {/* Buyer  */}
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
                            options={finalBuyerOption ? finalBuyerOption : null}
                            onChange={(e) => {
                              onChange(e.label);
                              handleChangeFinalBuyer(e.value);

                              setFinalSeason([]);
                              setSelectedFinalSeason({ label: "", value: "" });

                              setFinalStyleOption([]);
                              setSelectedFinalStyle({ label: "", value: "" });

                              setFinalOperationValue([]);
                              setSelectedFinalOperation({
                                label: "",
                                value: "",
                              });

                              setSelectedFinalBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedFinalBuyer.value,
                              label: selectedFinalBuyer.label,
                            }}
                          />
                        )}
                        name="finalbuyer"
                        control={control}
                      />
                    </div>
                  </div>
                </div>

                {/* Season  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="finalseason"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              options={finalSeason}
                              onChange={(e) => {
                                onChange(e.label);
                                setSelectedFinalSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedFinalSeason.value,
                                label: selectedFinalSeason.label,
                              }}
                            />
                          )}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Captype  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Captype :
                      </label>
                      <div className="col-md-7 ">
                        <Controller
                          control={control}
                          name="finalcaptype"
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
                                finalCaptypeGroupOption
                                  ? finalCaptypeGroupOption
                                  : []
                              }
                              onChange={(val) => {
                                onChange(
                                  (val.value, val.label),
                                  setSelectedFinalCaptypeGroup({
                                    label: val.label,
                                    value: val.value,
                                  })
                                );
                              }}
                              value={{
                                label: selectedFinalCaptypeGroup.label,
                                value: selectedFinalCaptypeGroup.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Style  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalstyle"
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
                            options={finalStyleOption ? finalStyleOption : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                handleChangeFinalStyle(val.value),

                                setSelectedFinalStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                              setFinalOperationValue([]);
                              setSelectedFinalOperation({
                                label: "",
                                value: "",
                              });

                              setFinalSizeOption([]);
                              setSelectedFinalSize({
                                label: "",
                                value: "",
                              });
                              setFianlItemNameOption([]);
                              setSelectedFinalItemName({
                                label: "",
                                value: "",
                              });
                            }}
                            value={{
                              label: selectedFinalStyle.label,
                              value: selectedFinalStyle.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Operation  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Operation:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finaloperation"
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
                            options={
                              finalOperationValue ? finalOperationValue : []
                            }
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                // handleChangeOperation(val.value),
                                //   getColor(val.label),
                                //   getSMV(val.label),
                                setSelectedFinalOperation({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedFinalOperation.label,
                              value: selectedFinalOperation.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                {/* PO  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        PO :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="finalpo"
                          id="finalpo"
                          //min="0"
                          //step="1"
                          value={finalPo}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFinalPo(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">Color:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="fianlcolor"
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
                            options={finalColorOption ? finalColorOption : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeColor(val.label),
                                setSelectedFinalColor({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalColor
                                ? selectedFinalColor.label
                                : "",
                              value: selectedFinalColor
                                ? selectedFinalColor.label
                                : "",
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Model  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Model :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="finalmodel"
                          id="finalmodel"
                          //min="0"
                          //step="1"
                          value={finalModel}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFinalModel(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Size  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalsize"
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
                            options={finalSizeOption ? finalSizeOption : []}
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeSize(val.label),
                                setSelectedFinalSize({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalSize.label
                                ? selectedFinalSize.label
                                : "",
                              value: selectedFinalSize.value
                                ? selectedFinalSize.value
                                : "",
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* Item Name  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Item Name:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalitemname"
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
                            options={
                              finalItemNameOption ? finalItemNameOption : []
                            }
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedFinalItemName({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedFinalItemName.label
                                ? selectedFinalItemName.label
                                : "",
                              value: selectedFinalItemName.value
                                ? selectedFinalItemName.value
                                : "",
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Item Number  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Item Number:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="finalitemnumber"
                        id="finalitemnumber"
                        //min="0"
                        //step="1"
                        value={finalItemNumber}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setFinalItemNumber(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Date  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label ">
                        Buy Date:
                      </label>
                      <div className="col-md-7">
                        <input
                          type="date"
                          style={inputStyle}
                          name="finalorderbuydate"
                          id="finalorderbuydate"
                          defaultValue={orderBuyDate}
                          value={orderBuyDate}
                          onChange={(e) => {
                            setOrderBuyDate(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Order Creation Date  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label ">
                        Order Creation Date:
                      </label>
                      <div className="col-md-7">
                        <input
                          type="date"
                          style={inputStyle}
                          name="finalordercreationdate"
                          id="finalordercreationdate"
                          defaultValue={orderCreationDate}
                          value={orderCreationDate}
                          onChange={(e) => {
                            setOrderCreationDate(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Order Grp  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label">
                        Order Grp:
                      </label>
                      <div className="col-md-7">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="finalordergroup"
                          id="finalordergroup"
                          //min="0"
                          //step="1"
                          value={orderGroup}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setOrderGroup(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Proto No  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Proto No:</label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        autocomplete="off"
                        type="text"
                        style={inputStyle}
                        name="finalprotono"
                        id="finalprotono"
                        //min="0"
                        //step="1"
                        value={finalProtoNo}
                        ref={register({ required: true })}
                        onChange={(e) => {
                          setFinalProtoNo(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                {/* Order Qty  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Order Qty :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="number"
                          style={inputStyle}
                          name="finalorderqty"
                          id="finalorderqty"
                          min="0"
                          //step="1"
                          value={finalOrderQty ? finalOrderQty || "" : ""}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            if (e.target.value > data[0].balanceQty) {
                              toast.error(
                                "Order Quantity Can't be greater than Balance Quantity!!"
                              );
                              setFinalOrderQty(data[0].balanceQty);
                            } else {
                              setFinalOrderQty(e.target.value);
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* EHD/Ship Date  */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label required">
                        EHD/Ship Date:
                      </label>
                      <div className="col-md-7">
                        <input
                          type="date"
                          style={inputStyle}
                          name="finalehdshipdate"
                          id="finalehdshipdate"
                          defaultValue={ehdShipDate}
                          value={ehdShipDate}
                          onChange={(e) => {
                            setEhdShipDate(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Order Type  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Order Type:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalordertype"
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
                              finalOrderTypeOptions ? finalOrderTypeOptions : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalOrderType({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalOrderType.label,
                              value: selectedFinalOrderType.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Pc/Ctn */}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Pc/Ctn :
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="number"
                          style={inputStyle}
                          name="finalpcctn"
                          id="finalpcctn"
                          min="0"
                          //step="1"
                          value={finalPcCtn}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFinalPcCtn(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Pc/Ctn Size*/}
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Pc/Ctn Size:
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="finalpcctnsize"
                          id="finalpcctnsize"
                          //min="0"
                          //step="1"
                          value={finalPcCtnSize}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFinalPcCtnSize(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Final Destination Place  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Destination Place:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finaldestinationplace"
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
                              finalDestinationPlaceOption
                                ? finalDestinationPlaceOption
                                : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalDestinationPlace({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalDestinationPlace.label,
                              value: selectedFinalDestinationPlace.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* Final Destination Country  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">
                        Destination Country:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finaldestinationcountry"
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
                              finalDestinationCountryOption
                                ? finalDestinationPlaceOption
                                : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalDestinationCountry({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalDestinationCountry.label,
                              value: selectedFinalDestinationCountry.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* Final Port Of Destination  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">
                        Port Of Destination:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalportofdestination"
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
                              finalPortOfDestinationOption
                                ? finalPortOfDestinationOption
                                : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalPortOfDestination({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalPortOfDestination.label,
                              value: selectedFinalPortOfDestination.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* Final Port Of Loading  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Port Of Loading:</label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalportofloading"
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
                              finalPortOfLoadingOption
                                ? finalPortOfLoadingOption
                                : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalPortOfLoading({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalPortOfLoading.label,
                              value: selectedFinalPortOfLoading.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                {/* Final Port Of Delivery  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label ">
                        Port Of Delivery:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalportofdelivery"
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
                              finalPortOfDeliveryOption
                                ? finalPortOfDeliveryOption
                                : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalPortOfDelivery({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalPortOfDelivery.label,
                              value: selectedFinalPortOfDelivery.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Set Code
                      </label>
                      <div className="col-md-7 ">
                        <input
                          autocomplete="off"
                          type="text"
                          style={inputStyle}
                          name="finalSetCode"
                          id="finalSetCode"
                          //min="0"
                          //step="1"
                          value={setCode}
                          ref={register({ required: true })}
                          onChange={(e) => {
                            setFinalSetCode(e.target.value);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Assign To  */}
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Assign To:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <Controller
                        control={control}
                        name="finalassignto"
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
                              finalAssignToOption ? finalAssignToOption : []
                            }
                            onChange={(val) => {
                              onChange(
                                (val.value, val.label),
                                // handleChangeFinalStyle(val.value),
                                setSelectedFinalAssignTo({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedFinalAssignTo.label,
                              value: selectedFinalAssignTo.value,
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
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={submitMasterPoDetails}
                    >
                      <i className="fa fa-floppy-o "></i>
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>{" "}
          </div>{" "}
        </div>
      )}
    </>
  );
}
export default CreateMasterPO;
