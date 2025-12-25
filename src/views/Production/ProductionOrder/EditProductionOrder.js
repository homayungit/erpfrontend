import React, { Fragment, useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import moment from "moment";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { Controller } from "react-hook-form";
import Select from "react-select";
import AsyncSelect from "react-select/async";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import $ from "jquery";
function EditProductionOrder() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };
  //setSelectedBuyer
  const globalValue = useContext(GlobalValue);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedSeasonID, setSelectedSeasonID] = useState();
  const [selectedPOID, setSelectedPOID] = useState();
  const [selectedStyleID, setSelectedStyleID] = useState();
  const [seasonOption, setSeasonOption] = useState();
  const [poOption, setPOOption] = useState();
  const [styleOption, setStyleOption] = useState();
  const [itemOption, setItemOption] = useState();

  const [buyerOption, setBuyerOption] = useState();

  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [selectedPO, setSelectedPO] = useState({ label: "", value: "" });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedItemID, setSelectedItemID] = useState();
  const [detailData, setDetailData] = useState([]);
  const [headerData, setHeaderData] = useState([]);
  const [isShow, setIsShow] = useState(false);
  const [beneficaryData, setBeneficaryData] = useState([]);
  const [sizeBystyle, setSizeBystyle] = useState([]);
  const [buymonthData, setBuymonth] = useState([]);
  const [currencyData, setCurrencyData] = useState([]);
  const [loadingportData, setLoadingportData] = useState([]);
  const [modeofPaymentData, setModeofPaymentData] = useState([]);
  const [orderTypeData, setOrderTypeData] = useState([]);
  const [storeData, setStoreData] = useState([]);
  const [portofdestinationData, setPortofdestinationData] = useState([]);
  const [colorData, setColorData] = useState([]);
  const [shippingModeData, setShippingModeData] = useState([]);
  const [delivaryportData, setDelivaryportData] = useState([]);
  const [delivaryplaceData, setDelivaryplace] = useState([]);
  const [destinationCountryData, setDestinationCountry] = useState([]);
  const [destinationPlaceData, setDestinationPlace] = useState([]);
  const [shippingstatusData, setShippingStatus] = useState([]);
  const [captypegroupData, setCapTypeGroup] = useState([]);

  const [assigntoData, setAssigntoData] = useState([]);

  useEffect(() => {
    loadBuyerOptions();
    loadBeneficary();
    loadMonthOptions();
    loadCurrencyOptions();
    loadLoadingPortOptions();
    loadPaymentMethodOptions();
    loadOrderTypeOptions();
    loadStoreOptions();
    loadDestinationPortOptions();
    loadColorOptions();
    loadShipmentModeOptions();
    loadDeliveryPortOptions();
    loadCompanyOptions();
    loadDeliveryPlaceOptions();
    loadDestinationCountryOptions();
    loadDestinationPlaceOptions();
    loadShippingStatusOptions();
    loadCapTypeGroupOptions();
  }, []);
  const loadDeliveryPlaceOptions = () => {
    return instance
      .post("Common/GetDropDownDeliveryPlace")
      .then((res) => setShippingStatus(res.data.res));
  };
  const loadCapTypeGroupOptions = () => {
    return instance
      .post("Common/GetDropDownCaptypeGroup")
      .then((res) => setCapTypeGroup(res.data.res));
  };
  const loadShippingStatusOptions = () => {
    return instance
      .post("Common/GetDropDownShippingStatus")
      .then((res) => setDelivaryplace(res.data.res));
  };
  const loadDestinationPlaceOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationPlace")
      .then((res) => setDestinationPlace(res.data.res));
  };
  const loadDestinationCountryOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationCountry")
      .then((res) => setDestinationCountry(res.data.res));
  };
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };
  const loadCompanyOptions = () => {
    return instance
      .post("Common/GetDropDownCompany")
      .then((res) => setAssigntoData(res.data.res));
  };
  const loadDeliveryPortOptions = () => {
    return instance
      .post("Common/GetDropDownDeliveryPort")
      .then((res) => setDelivaryportData(res.data.res));
  };
  const loadShipmentModeOptions = () => {
    return instance.post("Common/GetDropDownShipmentMode").then((res) => {
      setShippingModeData(res.data.res);
    });
  };
  const loadColorOptions = () => {
    return instance
      .post("Common/GetDropDownColor")
      .then((res) => setColorData(res.data.res));
  };
  const loadDestinationPortOptions = () => {
    return instance
      .post("Common/GetDropDownDestinationPort")
      .then((res) => setPortofdestinationData(res.data.res));
  };
  const loadStoreOptions = () => {
    return instance
      .post("Common/GetDropDownStore")
      .then((res) => setStoreData(res.data.res));
  };
  const loadOrderTypeOptions = () => {
    return instance
      .post("Common/GetDropDownOrderType")
      .then((res) => setOrderTypeData(res.data.res));
  };
  const loadPaymentMethodOptions = () => {
    return instance
      .post("Common/GetDropDownPaymentMethod")
      .then((res) => setModeofPaymentData(res.data.res));
  };
  const loadLoadingPortOptions = () => {
    return instance
      .post("Common/GetDropDownLoadingPort")
      .then((res) => setLoadingportData(res.data.res));
  };
  const loadCurrencyOptions = () => {
    return instance.post("Common/GetDropDownCurrency").then((res) => {
      setCurrencyData(res.data.res);
    });
  };
  const loadBeneficary = () => {
    return instance.post("Common/GetDropDownBenificiaryCompany").then((res) => {
      var ParseData = res.data.res;
      setBeneficaryData(ParseData);
    });
  };
  const loadMonthOptions = () => {
    return instance
      .post("Common/GetDropDownMonth")
      .then((res) => setBuymonth(res.data.res));
  };
  function handleChangeBuyer(v) {
    // debugger;

    if (v != null) {
      setIsShow(false);
      setHeaderData([]);

      loadSeasonOptionsByID(v);
    }
  }
  function handleChangeSeason(v) {
    //debugger;
    if (v != null) {
      //console.log('SeasonID', v.value);
      setSelectedSeasonID(v);
      loadStyleOptionsByID(v);
      // loadPOOptionsByID(v);
    }
  }
  function handleChangePO(v) {
    debugger;
    if (v != null) {
      //console.log('PO', v.value);
      setSelectedPOID(v);
      loadItemOptionsByID(v);
      // loadStyleOptionsByID(v);
    }
  }
  function handleChangeStyle(v) {
    // debugger;
    if (v != null) {
      // console.log('StyleID', v.value);
      loadPOOptionsByID(v);
      setSelectedStyleID(v);

      // loadItemOptionsByID(v);
      instance
        .post(`ProductionOrder/PpSizeByStyleId/${
          encodeURIComponent(v)}`)
        .then((res) => {
          var array = [];
          var data = res.data.res;
          data.forEach((element) => {
            var obj = {};
            obj.label = element.sizename;
            obj.value = element.stylesizeid;
            array.push(obj);
          });
          setSizeBystyle(array);
          console.log("Size", array);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }

  function handleChangeItem(v) {
    //debugger;
    if (v != null) {
      //console.log('ItemID', v.value);
      setSelectedItemID(v);

      GetAllDetails(v);
    }
  }
  const loadSeasonOptionsByID = async (buyerid) => {
    return instance
      .post(`Common/GetDropDownSeasonByBuyerID/${
        encodeURIComponent(buyerid)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadPOOptionsByID = async (styleid) => {
    return instance
      .post(
        `Common/GetDropDownPOByBuyerAndSeasonID/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeason.value)}/${
              encodeURIComponent(styleid)}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  // const loadPOOptionsByID = async (seasonid) => {
  //   return instance
  //     .post(
  //       `Common/GetDropDownPOByBuyerAndSeasonID/${selectedBuyer.value}/${seasonid}`
  //     )
  //     .then((res) => setPOOption(res.data.res));
  // };

  // const loadStyleOptionsByID = async (poid) => {
  //   return instance
  //     .post(
  //       `Common/GetDropDownStyleByBuyerAndSeasonAndPOID/${selectedBuyer.value}/${selectedSeasonID}/${poid}`
  //     )
  //     .then((res) => setStyleOption(res.data.res));
  // };

  const loadStyleOptionsByID = async (poid) => {
    return instance
      .post(
        // `Common/GetDropDownStyleByBuyerAndSeasonAndPOID/${selectedBuyer.value}/${selectedSeasonID}/${poid}`
        `Common/GetDropDownStyleByBuyerAndSeasonAndPOID/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(poid)}/${
              encodeURIComponent(0)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  // const loadItemOptionsByID = async (styleid) => {
  //   return instance
  //     .post(
  //       `Common/GetDropDownItemByBuyerAndSeasonPOAndStyleID/${selectedBuyer.value}/${selectedSeasonID}/${selectedPOID}/${styleid}`
  //     )
  //     .then((res) => setItemOption(res.data.res));
  // };

  const loadItemOptionsByID = async (poid) => {
    return instance
      .post(
        `Common/GetDropDownItemByBuyerAndSeasonPOAndStyleID/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeasonID)}/${
              encodeURIComponent(selectedStyle.value)}/${
                encodeURIComponent(poid)}`
      )
      .then((res) => setItemOption(res.data.res));
  };

  const GetAllDetails = async (itemid) => {
    await instance
      .post(
        `ProductionOrder/GetAllDetailsByID/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(selectedSeasonID)}/${
              encodeURIComponent(selectedPOID)}/${
                encodeURIComponent(selectedStyleID)}/${
                  encodeURIComponent(itemid)}`
      )
      .then((res) => {
        headerDetails(selectedBuyer.value);
        setDetailData(res.data.res);
      })
      .catch((err) => console.log(err));
  };

  const headerDetails = async (id) => {
    setHeaderData([]);
    setIsShow(false);
    const result = await instance.post(`ProductionOrder/ExcelTableData/${
      encodeURIComponent(id)}`
  );
    var tableData = JSON.parse(result.data.res);
    var headerTable = [];
    if (tableData != null) {
      // setShowSizeGrid(true);  off kora lagbe

      debugger;

      tableData.forEach((element) => {
        switch (element.dataIndex) {
          case "benificiaryname":
            headerTable.push({
              title: "Beneficiary Name",
              field: "benificiaryname",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.benificiaryname
                        ? props.rowData.benificiaryname
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.benificiaryname
                        ? props.rowData.benificiaryname
                        : "",
                    }}
                    options={beneficaryData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var benificiaryname =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.benificiaryname =
                          benificiaryname === undefined
                            ? null
                            : benificiaryname;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.benificiaryname = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          // case "sizename":
          //   headerTable.push({
          //     title: "Size Name",
          //     field: "sizename",
          //     editComponent: (props) => {
          //       debugger;
          //       return (
          //         <Autocomplete
          //           id={"combo-box-demo"}
          //           autoComplete
          //           includeInputInList
          //           defaultValue={{
          //             value: 0,
          //             label: props.rowData.sizename
          //               ? props.rowData.sizename
          //               : "",
          //           }}
          //           value={{
          //             value: 0,
          //             label: props.rowData.sizename
          //               ? props.rowData.sizename
          //               : "",
          //           }}
          //           options={sizeBystyle}
          //           getOptionLabel={(option) =>
          //             option
          //               ? option.sizename === undefined
          //                 ? ""
          //                 : option.sizename
          //               : ""
          //           }
          //           onChange={(e, value) => {
          //             if (e) {
          //               e.preventDefault();
          //               props.onChange(
          //                 e.target.value === 0
          //                   ? e.target.innerText
          //                   : e.target.value
          //               );
          //               var Sdata = { ...props.rowData };
          //               var sizename =
          //                 e.target.value === 0
          //                   ? e.target.innerText
          //                   : e.target.value;
          //               Sdata.sizename =
          //                 sizename === undefined ? null : sizename;
          //               props.onRowDataChange(Sdata);
          //             }
          //             // console.clear();
          //           }}
          //           onInputChange={(e, value) => {
          //             var Sdata = { ...props.rowData };
          //             var oper = value;
          //             props.rowData.sizename = oper;
          //             //console.log(value);
          //           }}
          //           style={{ width: 130 }}
          //           renderInput={(params) => (
          //             <TextField {...params} variant="standard" size="small" />
          //           )}
          //         />
          //       );
          //     },
          //   });
          //   break;
          case "sizename":
            headerTable.push({
              title: "Size Name",
              field: "sizename",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.sizename
                        ? props.rowData.sizename
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.sizename
                        ? props.rowData.sizename
                        : "",
                    }}
                    options={sizeBystyle}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var sizename =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.sizename =
                          sizename === undefined ? null : sizename;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.sizename = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "orderqty":
            headerTable.push({
              title: "Order Quantity",
              field: "orderqty",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.orderqty
                        ? props.rowData.orderqty
                        : props.orderqty
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "fgmodel_colorcode":
            headerTable.push({
              title: "FG Model/ Color Code",
              field: "fgmodel_colorcode",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.fgmodel_colorcode
                        ? props.rowData.fgmodel_colorcode
                        : props.fgmodel_colorcode
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "itemnumber":
            headerTable.push({
              title: "Item Number",
              field: "itemnumber",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.itemnumber
                        ? props.rowData.itemnumber
                        : props.itemnumber
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "gmtdesignation_description":
            headerTable.push({
              title: "GMT Designation/Description",
              field: "gmtdesignation_description",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.gmtdesignation_description
                        ? props.rowData.gmtdesignation_description
                        : props.gmtdesignation_description
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "buymonth":
            headerTable.push({
              title: "Buy Month",
              field: "buymonth",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.buymonth
                        ? props.rowData.buymonth
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.buymonth
                        ? props.rowData.buymonth
                        : "",
                    }}
                    options={buymonthData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var buymonth =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.buymonth =
                          buymonth === undefined ? null : buymonth;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.buymonth = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          //--------------------------
          case "currency":
            headerTable.push({
              title: "Currency",
              field: "currency",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.currency
                        ? props.rowData.currency
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.currency
                        ? props.rowData.currency
                        : "",
                    }}
                    options={currencyData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var currency =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.currency =
                          currency === undefined ? null : currency;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.currency = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "ordercreationdate":
            headerTable.push({
              title: "Order Creation Date",
              field: "ordercreationdate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.ordercreationdate
                          ? props.rowData.ordercreationdate
                          : props.ordercreationdate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;

          case "finalauditdate":
            headerTable.push({
              title: "Final Audit Date",
              field: "finalauditdate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.finalauditdate
                          ? props.rowData.finalauditdate
                          : props.finalauditdate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "masterblister":
            headerTable.push({
              title: "Master Blister",
              field: "masterblister",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.masterblister
                        ? props.rowData.masterblister
                        : props.masterblister
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "portofloadingname":
            headerTable.push({
              title: "Port of Loading",
              field: "portofloadingname",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.portofloadingname
                        ? props.rowData.portofloadingname
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.portofloadingname
                        ? props.rowData.portofloadingname
                        : "",
                    }}
                    options={loadingportData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var portofloadingname =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.portofloadingname =
                          portofloadingname === undefined
                            ? null
                            : portofloadingname;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.portofloadingname = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "washstartdate":
            headerTable.push({
              title: "Wash Start Date",
              field: "washstartdate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.washstartdate
                          ? props.rowData.washstartdate
                          : props.washstartdate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "incoterms_shippingterms":
            headerTable.push({
              title: "Inco Terms/Shipping Terms",
              field: "incoterms_shippingterms",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.incoterms_shippingterms
                        ? props.rowData.incoterms_shippingterms
                        : props.incoterms_shippingterms
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "masterorderno":
            headerTable.push({
              title: "Master Order no",
              field: "masterorderno",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.masterorderno
                        ? props.rowData.masterorderno
                        : props.masterorderno
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "contractualdeliverydate":
            headerTable.push({
              title: "Contractual Delivery Date",
              field: "contractualdeliverydate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.contractualdeliverydate
                          ? props.rowData.contractualdeliverydate
                          : props.contractualdeliverydate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "ordergroup":
            headerTable.push({
              title: "Order Group",
              field: "ordergroup",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.ordergroup
                        ? props.rowData.ordergroup
                        : props.ordergroup
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "packing_cartonsize":
            headerTable.push({
              title: "Packing/Carton Size",
              field: "packing_cartonsize",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.packing_cartonsize
                        ? props.rowData.packing_cartonsize
                        : props.packing_cartonsize
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "cartonquantity":
            headerTable.push({
              title: "Carton Quantity",
              field: "cartonquantity",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.cartonquantity
                        ? props.rowData.cartonquantity
                        : props.cartonquantity
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "pcddate":
            headerTable.push({
              title: "PCD date",
              field: "pcddate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.pcddate
                          ? props.rowData.pcddate
                          : props.pcddate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "modeofpayment":
            headerTable.push({
              title: "Mode of Payment",
              field: "modeofpayment",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.modeofpayment
                        ? props.rowData.modeofpayment
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.modeofpayment
                        ? props.rowData.modeofpayment
                        : "",
                    }}
                    options={modeofPaymentData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var modeofpayment =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.modeofpayment =
                          modeofpayment === undefined ? null : modeofpayment;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.modeofpayment = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "ordertypename":
            headerTable.push({
              title: "Order Type Name",
              field: "ordertypename",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.ordertypename
                        ? props.rowData.ordertypename
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.ordertypename
                        ? props.rowData.ordertypename
                        : "",
                    }}
                    options={orderTypeData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var ordertypename =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.ordertypename =
                          ordertypename === undefined ? null : ordertypename;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.ordertypename = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "transshipmentallowed":
            headerTable.push({
              title: "Trans Shipment Allowed",
              field: "transshipmentallowed",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.transshipmentallowed
                        ? props.rowData.transshipmentallowed
                        : props.transshipmentallowed
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "setcode":
            headerTable.push({
              title: "Set Code",
              field: "setcode",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.setcode
                        ? props.rowData.setcode
                        : props.setcode
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "quantityperset":
            headerTable.push({
              title: "Quantity Per Set",
              field: "quantityperset",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.quantityperset
                        ? props.rowData.quantityperset
                        : props.quantityperset
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "washfinishdate":
            headerTable.push({
              title: "Wash Finish Date",
              field: "washfinishdate",
              editComponent: (props) => {
                return (
                  <input
                    type="date"
                    style={inputStyle}
                    defaultValue={
                      moment(
                        props.rowData.washfinishdate
                          ? props.rowData.washfinishdate
                          : props.washfinishdate
                      ).format("yyyy-MM-DD") || ""
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "orderreceiveddate_buydate":
            headerTable.push({
              title: "Order Received Date/ Buy Date",
              field: "orderreceiveddate_buydate",
              editable: "never",
              // editComponent: (props) => {
              //   return (
              //     <input
              //       type="date"
              //       style={inputStyle}
              //       defaultValue={
              //         moment(
              //           props.rowData.orderreceiveddate_buydate
              //             ? props.rowData.orderreceiveddate_buydate
              //             : props.orderreceiveddate_buydate
              //         ).format("yyyy-MM-DD") || ""
              //       }
              //       onChange={(e) => props.onChange(e.target.value)}
              //     />
              //   );
              // },
            });
            break;
          case "blisterpackunit":
            headerTable.push({
              title: "Blister Pack Unit",
              field: "blisterpackunit",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.blisterpackunit
                        ? props.rowData.blisterpackunit
                        : props.blisterpackunit
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "poalias":
            headerTable.push({
              title: "PO Alias",
              field: "poalias",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.poalias
                        ? props.rowData.poalias
                        : props.poalias
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "protono":
            headerTable.push({
              title: "Proto No",
              field: "protono",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.protono
                        ? props.rowData.protono
                        : props.protono
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "storename":
            headerTable.push({
              title: "Store Name",
              field: "storename",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.storename
                        ? props.rowData.storename
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.storename
                        ? props.rowData.storename
                        : "",
                    }}
                    options={storeData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var storename =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.storename =
                          storename === undefined ? null : storename;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.storename = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "ehd_crd_shipmentdate":
            headerTable.push({
              title: "EHD/CRD/Shipment Date",
              field: "ehd_crd_shipmentdate",
              editable: "never",
              // editComponent: (props) => {
              //   return (
              //     <input
              //       type="date"
              //       style={inputStyle}
              //       defaultValue={
              //         moment(
              //           props.rowData.ehd_crd_shipmentdate
              //             ? props.rowData.ehd_crd_shipmentdate
              //             : props.ehd_crd_shipmentdate
              //         ).format("yyyy-MM-DD") || ""
              //       }
              //       onChange={(e) => props.onChange(e.target.value)}
              //     />
              //   );
              // },
            });
            break;
          case "pc_carton":
            headerTable.push({
              title: "Pc/Carton",
              field: "pc_carton",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.pc_carton
                        ? props.rowData.pc_carton
                        : props.pc_carton
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;

          case "uniteachpoly":
            headerTable.push({
              title: "Unit Each Poly",
              field: "uniteachpoly",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.uniteachpoly
                        ? props.rowData.uniteachpoly
                        : props.uniteachpoly
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "unitprice":
            headerTable.push({
              title: "Unit Price",
              field: "unitprice",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.unitprice
                        ? props.rowData.unitprice
                        : props.unitprice
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "portofdestinationname":
            headerTable.push({
              title: "Port of Destination Name",
              field: "portofdestinationname",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.portofdestinationname
                        ? props.rowData.portofdestinationname
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.portofdestinationname
                        ? props.rowData.portofdestinationname
                        : "",
                    }}
                    options={portofdestinationData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var portofdestinationname =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.portofdestinationname =
                          portofdestinationname === undefined
                            ? null
                            : portofdestinationname;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.portofdestinationname = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "colorname":
            headerTable.push({
              title: "Color Name",
              field: "colorname",
              editable: "never",
              // editComponent: (props) => {
              //   return (
              //     <Autocomplete
              //       id={"combo-box-demo"}
              //       autoComplete
              //       includeInputInList
              //       defaultValue={{
              //         value: 0,
              //         label: props.rowData.colorname
              //           ? props.rowData.colorname
              //           : "",
              //       }}
              //       value={{
              //         value: 0,
              //         label: props.rowData.colorname
              //           ? props.rowData.colorname
              //           : "",
              //       }}
              //       options={colorData}
              //       getOptionLabel={(option) =>
              //         option
              //           ? option.label === undefined
              //             ? ""
              //             : option.label
              //           : ""
              //       }
              //       onChange={(e, value) => {
              //         if (e) {
              //           e.preventDefault();
              //           props.onChange(
              //             e.target.value === 0
              //               ? e.target.innerText
              //               : e.target.value
              //           );
              //           var Sdata = { ...props.rowData };
              //           var colorname =
              //             e.target.value === 0
              //               ? e.target.innerText
              //               : e.target.value;
              //           Sdata.colorname =
              //             colorname === undefined ? null : colorname;
              //           props.onRowDataChange(Sdata);
              //         }
              //         // console.clear();
              //       }}
              //       onInputChange={(e, value) => {
              //         var Sdata = { ...props.rowData };
              //         var oper = value;
              //         props.rowData.colorname = oper;
              //         //console.log(value);
              //       }}
              //       style={{ width: 130 }}
              //       renderInput={(params) => (
              //         <TextField {...params} variant="standard" size="small" />
              //       )}
              //     />
              //   );
              // },
            });
            break;
          case "shippingmood":
            headerTable.push({
              title: "Shipping Mood",
              field: "shippingmood",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.shippingmood
                        ? props.rowData.shippingmood
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.shippingmood
                        ? props.rowData.shippingmood
                        : "",
                    }}
                    options={shippingModeData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var shippingmood =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.shippingmood =
                          shippingmood === undefined ? null : shippingmood;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.shippingmood = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "excessshipmentallowed_tolarence":
            headerTable.push({
              title: "Excess Shipment Allowed Tolarence",
              field: "excessshipmentallowed_tolarence",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.excessshipmentallowed_tolarence
                        ? props.rowData.excessshipmentallowed_tolarence
                        : props.excessshipmentallowed_tolarence
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "partialshipmentallowed":
            headerTable.push({
              title: "Partial Shipment Allowed",
              field: "partialshipmentallowed",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.partialshipmentallowed
                        ? props.rowData.partialshipmentallowed
                        : props.partialshipmentallowed
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "portofdelivery":
            headerTable.push({
              title: "Port of Delivery",
              field: "portofdelivery",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.portofdelivery
                        ? props.rowData.portofdelivery
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.portofdelivery
                        ? props.rowData.portofdelivery
                        : "",
                    }}
                    options={delivaryportData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var portofdelivery =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.portofdelivery =
                          portofdelivery === undefined ? null : portofdelivery;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.portofdelivery = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          // case "deliveryplace":
          //   headerTable.push({
          //     title: "Delivery Place",
          //     field: "portofdelivery",
          //     editComponent: (props) => {
          //       return (
          //         <Autocomplete
          //           id={"combo-box-demo"}
          //           autoComplete
          //           includeInputInList
          //           defaultValue={{
          //             value: 0,
          //             label: props.rowData.deliveryplace
          //               ? props.rowData.deliveryplace
          //               : "",
          //           }}
          //           value={{
          //             value: 0,
          //             label: props.rowData.deliveryplace
          //               ? props.rowData.deliveryplace
          //               : "",
          //           }}
          //           options={delivaryplaceData}
          //           getOptionLabel={(option) =>
          //             option
          //               ? option.label === undefined
          //                 ? ""
          //                 : option.label
          //               : ""
          //           }
          //           onChange={(e, value) => {
          //             if (e) {
          //               e.preventDefault();
          //               props.onChange(
          //                 e.target.value === 0
          //                   ? e.target.innerText
          //                   : e.target.value
          //               );
          //               var Sdata = { ...props.rowData };
          //               var deliveryplace =
          //                 e.target.value === 0
          //                   ? e.target.innerText
          //                   : e.target.value;
          //               Sdata.deliveryplace =
          //                 deliveryplace === undefined ? null : deliveryplace;
          //               props.onRowDataChange(Sdata);
          //             }
          //             // console.clear();
          //           }}
          //           onInputChange={(e, value) => {
          //             var Sdata = { ...props.rowData };
          //             var oper = value;
          //             props.rowData.deliveryplace = oper;
          //             //console.log(value);
          //           }}
          //           style={{ width: 130 }}
          //           renderInput={(params) => (
          //             <TextField {...params} variant="standard" size="small" />
          //           )}
          //         />
          //       );
          //     },
          //   });
          //   break;
          case "deliveryplace":
            headerTable.push({
              title: "Delivery Place",
              field: "deliveryplace",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.deliveryplace
                        ? props.rowData.deliveryplace
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.deliveryplace
                        ? props.rowData.deliveryplace
                        : "",
                    }}
                    options={delivaryplaceData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var deliveryplace =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.deliveryplace =
                          deliveryplace === undefined ? null : deliveryplace;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.deliveryplace = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "assignto":
            headerTable.push({
              title: "Assign to",
              field: "assignto",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.assignto
                        ? props.rowData.assignto
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.assignto
                        ? props.rowData.assignto
                        : "",
                    }}
                    options={assigntoData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var assignto =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.assignto =
                          assignto === undefined ? null : assignto;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.assignto = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "vasindicator":
            headerTable.push({
              title: "Vas Indicator",
              field: "vasindicator",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.vasindicator
                        ? props.rowData.vasindicator
                        : props.vasindicator
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "inseam_dim":
            headerTable.push({
              title: "In Seam/Dim",
              field: "inseam_dim",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.inseam_dim
                        ? props.rowData.inseam_dim
                        : props.inseam_dim
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "remarks":
            headerTable.push({
              title: "Remarks",
              field: "remarks",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.remarks
                        ? props.rowData.remarks
                        : props.remarks
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "itemno_sizecode":
            headerTable.push({
              title: "Item No / Size Code",
              field: "itemno_sizecode",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.itemno_sizecode
                        ? props.rowData.itemno_sizecode
                        : props.itemno_sizecode
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "destinationcode":
            headerTable.push({
              title: "Destination Code",
              field: "destinationcode",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.destinationcode
                        ? props.rowData.destinationcode
                        : props.destinationcode
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;
          case "extractionpo":
            headerTable.push({
              title: "Extraction PO",
              field: "extractionpo",
              editComponent: (props) => {
                return (
                  <input
                    type="text"
                    style={inputStyle}
                    defaultValue={
                      props.rowData.extractionpo
                        ? props.rowData.extractionpo
                        : props.extractionpo
                    }
                    onChange={(e) => props.onChange(e.target.value)}
                  />
                );
              },
            });
            break;

          case "destinationplace":
            headerTable.push({
              title: "Destination Place",
              field: "destinationplace",
              editable: "never",
              // editComponent: (props) => {
              //   return (
              //     <Autocomplete

              //       id={"combo-box-demo"}
              //       autoComplete
              //       includeInputInList
              //       defaultValue={{
              //         value: 0,
              //         label: props.rowData.destinationplace
              //           ? props.rowData.destinationplace
              //           : "",
              //       }}
              //       value={{
              //         value: 0,
              //         label: props.rowData.destinationplace
              //           ? props.rowData.destinationplace
              //           : "",
              //       }}
              //       options={destinationPlaceData}
              //       getOptionLabel={(option) =>
              //         option
              //           ? option.label === undefined
              //             ? ""
              //             : option.label
              //           : ""
              //       }
              //       onChange={(e, value) => {
              //         if (e) {
              //           e.preventDefault();
              //           props.onChange(
              //             e.target.value === 0
              //               ? e.target.innerText
              //               : e.target.value
              //           );
              //           var Sdata = { ...props.rowData };
              //           var destinationplace =
              //             e.target.value === 0
              //               ? e.target.innerText
              //               : e.target.value;
              //           Sdata.destinationplace =
              //             destinationplace === undefined
              //               ? null
              //               : destinationplace;
              //           props.onRowDataChange(Sdata);
              //         }
              //       }}
              //       onInputChange={(e, value) => {
              //         var Sdata = { ...props.rowData };
              //         var oper = value;
              //         props.rowData.destinationplace = oper;
              //       }}
              //       style={{ width: 130 }}
              //       renderInput={(params) => (
              //         <TextField {...params} variant="standard" size="small" />
              //       )}
              //     />
              //   );
              // },
            });
            break;
          case "destinationcountry":
            headerTable.push({
              title: "Destination Country",
              field: "destinationcountry",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.destinationcountry
                        ? props.rowData.destinationcountry
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.destinationcountry
                        ? props.rowData.destinationcountry
                        : "",
                    }}
                    options={destinationCountryData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var destinationcountry =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.deliveryplace =
                          destinationcountry === undefined
                            ? null
                            : destinationcountry;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.destinationcountry = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "shippingstatus":
            headerTable.push({
              title: "Shipping Status",
              field: "shippingstatus",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.shippingstatus
                        ? props.rowData.shippingstatus
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.shippingstatus
                        ? props.rowData.shippingstatus
                        : "",
                    }}
                    options={shippingstatusData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var shippingstatus =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.shippingstatus =
                          shippingstatus === undefined ? null : shippingstatus;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.shippingstatus = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;
          case "captypegroup":
            headerTable.push({
              title: "Cap Type Group",
              field: "captypegroup",
              editComponent: (props) => {
                return (
                  <Autocomplete
                    id={"combo-box-demo"}
                    autoComplete
                    includeInputInList
                    defaultValue={{
                      value: 0,
                      label: props.rowData.captypegroup
                        ? props.rowData.captypegroup
                        : "",
                    }}
                    value={{
                      value: 0,
                      label: props.rowData.captypegroup
                        ? props.rowData.captypegroup
                        : "",
                    }}
                    options={captypegroupData}
                    getOptionLabel={(option) =>
                      option
                        ? option.label === undefined
                          ? ""
                          : option.label
                        : ""
                    }
                    onChange={(e, value) => {
                      if (e) {
                        e.preventDefault();
                        props.onChange(
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value
                        );
                        var Sdata = { ...props.rowData };
                        var captypegroup =
                          e.target.value === 0
                            ? e.target.innerText
                            : e.target.value;
                        Sdata.captypegroup =
                          captypegroup === undefined ? null : captypegroup;
                        props.onRowDataChange(Sdata);
                      }
                      // console.clear();
                    }}
                    onInputChange={(e, value) => {
                      var Sdata = { ...props.rowData };
                      var oper = value;
                      props.rowData.shippingstatus = oper;
                      //console.log(value);
                    }}
                    style={{ width: 130 }}
                    renderInput={(params) => (
                      <TextField {...params} variant="standard" size="small" />
                    )}
                  />
                );
              },
            });
            break;

          default:
            headerTable.push({
              title: "Reference",
              field: "referenceid",
              hidden: true,
            });
            break;
        }
      });
    }
    setHeaderData(headerTable);
    setIsShow(true);
  };

  const { register, handleSubmit, control, errors, reset, setValue } = useForm(
    {}
  );

  const handleRowUpdate = (newData, oldData, resolve) => {
    let errorArray = [];
    debugger;
    var Udata = { ...newData, ...globalValue };
    //console.log(Udata);
    debugger;
    instance
      .post("ProductionOrder/EditPOEntry", Udata)
      .then((res) => {
        //console.log(res.data.res[0].errorlist);
        toast.success(res.data.res[0].errorlist);

        const dataUpdate = [...detailData];
        const index = oldData.tableData.id;
        dataUpdate[index] = Udata;
        setDetailData([...dataUpdate]);

        resolve();
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const resetForm = () => {
    //debugger;
    setIsShow(false);
    setHeaderData([]);
    setDetailData([]);
    setSeasonOption([]);
    setPOOption([]);
    setStyleOption([]);
    setItemOption([]);
    reset();
  };

  return (
    <Fragment>
      <ToastLoad />
      <form>
        <div className="row">
          <div className="form-group col-lg-2">
            <div className="row ">
              <div className="col-lg-4">
                <label>Buyer:</label>
              </div>
              <div className="col-lg-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={buyerOption}
                      onChange={(e) => {
                        setValue("season", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setValue("po_id", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setValue("style", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setValue("item", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setSeasonOption([]);
                        setPOOption([]);
                        setStyleOption([]);
                        setItemOption([]);
                        // onChange's arg will send value into hook form
                        onChange(e.label);
                        handleChangeBuyer(e.value);
                        // reset({season=""});
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        //how to access label here?
                        value: value,
                        label: value,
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
          <div className="form-group col-lg-2">
            <div className="row ">
              <div className="col-lg-4">
                <label>Season:</label>
              </div>
              <div className="col-lg-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={seasonOption}
                      onChange={(e) => {
                        // onChange's arg will send value into hook form
                        setValue("po_id", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setValue("style", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setValue("item", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setIsShow(false);
                        setHeaderData([]);
                        setDetailData([]);
                        setPOOption([]);
                        setStyleOption([]);
                        setItemOption([]);
                        onChange(e.label);
                        handleChangeSeason(e.value);
                        setSelectedSeason({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        //how to access label here?
                        value: value,
                        label: value,
                      }}
                    />
                  )}
                  name="season"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-lg-2">
            <div className="row">
              <div className="col-lg-4">
                <label>Style:</label>
              </div>
              <div className="col-lg-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={styleOption}
                      onChange={(e) => {
                        setValue("item", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setIsShow(false);
                        setHeaderData([]);
                        setDetailData([]);
                        setItemOption([]);
                        // onChange's arg will send value into hook form
                        onChange(e.label);
                        handleChangeStyle(e.value);
                        setSelectedStyle({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        //how to access label here?
                        value: value,
                        label: value,
                      }}
                    />
                  )}
                  name="style"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-lg-2">
            <div className="row ">
              <div className="col-lg-4">
                <label>PO NO:</label>
              </div>
              <div className="col-lg-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={poOption}
                      onChange={(e) => {
                        debugger;
                        // onChange's arg will send value into hook form
                        // setValue("style", "", {
                        //   shouldValidate: true,
                        //   shouldDirty: true,
                        // });
                        setValue("item", "", {
                          shouldValidate: true,
                          shouldDirty: true,
                        });
                        setIsShow(false);
                        setHeaderData([]);
                        setDetailData([]);
                        // setStyleOption([]);
                        setItemOption([]);
                        onChange(e.label);
                        handleChangePO(e.value);
                        setSelectedPO({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        //how to access label here?
                        value: value,
                        label: value,
                      }}
                    />
                  )}
                  name="po_id"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>

          <div className="form-group col-lg-2">
            <div className="row ">
              <div className="col-lg-4">
                <label>GMT.Type:</label>
              </div>
              <div className="col-lg-8 ">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      options={itemOption}
                      onChange={(e) => {
                        // onChange's arg will send value into hook form
                        onChange(e.label);
                        handleChangeItem(e.value);
                        setSelectedItem({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        //how to access label here?
                        value: value,
                        label: value,
                      }}
                    />
                  )}
                  name="item"
                  control={control}
                  defaultValue={null}
                />
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <button
              type="button"
              className="btn btn-danger"
              onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i> Reset
            </button>
          </div>
        </div>
      </form>
      <hr />
      {isShow == true ? (
        <div className="row">
          <MaterialTable
            title="PO/ Order GMT.Type Wise Details"
            columns={headerData}
            data={detailData ? detailData : []}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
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
            editable={{
              onRowUpdate: (newData, oldData) =>
                new Promise((resolve) => {
                  handleRowUpdate(newData, oldData, resolve);
                  console.clear();
                }),
            }}
          />
        </div>
      ) : (
        <div
          style={{
            top: "50%",
            left: "30%",
            width: "auto",
            height: "50px",
            color: "white",
            // position: "absolute",
            textAlign: "center",
            margin: "auto",
          }}
        >
          <h1>Please Select All Above then list will be here for update</h1>
        </div>
      )}
    </Fragment>
  );
}

export default React.memo(EditProductionOrder);
