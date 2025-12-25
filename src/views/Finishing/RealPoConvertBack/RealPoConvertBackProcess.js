import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import GlobalValue from "src/GlobalValue";

function RealPoConvertBackProcess() {
  const globalValue = useContext(GlobalValue);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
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
  const [convertType, setConvertType] = useState("Normal");
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalReceivedCtn, setTotalReceivedCtn] = useState(0);
  const [totalChallanCtn, setTotalChallanCtn] = useState(0);
  const [totalAvailableCtn, setTotalAvailableCtn] = useState(0);
  const [checkingValidation, setCheckValidated] = useState(0);
  const [totalBackCtn, setTotalBackCtn] = useState(0);
  const [totalBackPcs, setTotalBackPcs] = useState(0);
  const [totalBackCbm, setTotalBackCbm] = useState(0);

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyle1 = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "rgb(215 195 207)",
    fontWeight: "bold",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    // const reloadCount = localStorage.getItem("RealPoConvertBackProcess");
    // if (reloadCount < 1) {
    //   localStorage.setItem("RealPoConvertBackProcess", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("RealPoConvertBackProcess");
    // }

    loadCompany();
    loadBuyer();
  }, []);

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyer = () => {
    return instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => {
        console.log("Buyer", res.data.res);
        setBuyerOption(res.data.res);
      });
  };

  const handleChangeBuyer = (value) => {
    var buyerId = value;
    instance
      .post(`CustomInformation/GetFinWarehouseSeasonByBuyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownStyleBySeason/${param1}/${param2}/${param3}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (buyerId, seasonId, styleId, po) => {
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `WarehouseStockReceived/GetDropDownPo/${param1}/${param2}/${param3}/${param4}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadColor = (param4) => {
    debugger;
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value;
    var param3 = selectedStyle.value;

    instance
      .post(
        `RealPoConvert/get_whreceived_color_by_po/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}/${
                encodeURIComponent(param4)}`
      )
      .then((res) => setColorOption(res.data.res));
  };

  const loadSize = (param5) => {
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value;
    var param3 = selectedStyle.value;
    var param4 = selectedPo.label;

    instance
      .post(
        `RealPoConvert/get_whreceived_size_by_color/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}/${
                encodeURIComponent(param4)}/${
                  encodeURIComponent(param5)}`
      )
      .then((res) => setSizeOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
    resetForm();
  };

  const resetForm = (e) => {
    setSelectedCompany({ value: "", label: "" });

    setSelectedBuyer({ value: "", label: "" });
    setSeasonOption([]);
    setSelectedSeason({ value: "", label: "" });
    setStyleOption([]);
    setSelectedStyle({ value: "", label: "" });
    setPoOption([]);
    setSelectedPo({ value: "", label: "" });
    setColorOption([]);
    setSelectedColor({ value: "", label: "" });
    setSizeOption([]);
    setSelectedSize({ value: "", label: "" });
    setConvertType("Normal");
    setData([]);
    setDetailData([]);

    setTotalReceivedCtn(0);
    setTotalChallanCtn(0);
    setTotalAvailableCtn(0);
    setCheckValidated(0);
    setTotalBackCtn(0);
    setTotalBackPcs(0);
    setTotalBackCbm(0);

    setIsSubmitDisabled(true);
  };

  const resetForm1 = (e) => {
    setSelectedSize({ value: "", label: "" });
    setData([]);
    setDetailData([]);

    setTotalReceivedCtn(0);
    setTotalChallanCtn(0);
    setTotalAvailableCtn(0);
    setCheckValidated(0);
    setTotalBackCtn(0);
    setTotalBackPcs(0);
    setTotalBackCbm(0);

    setIsSubmitDisabled(true);
  };

  const getCartonlistForSending = () => {
    var companyId = selectedCompany.value;
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var po = selectedPo.label;
    var color = selectedColor.label;
    var size = selectedSize.label;

    setData([]);
    if (
      companyId &&
      buyerId &&
      seasonId &&
      styleId &&
      po &&
      color &&
      size &&
      convertType
    ) {
      debugger;
      instance
        .post(
          `RealPoConvert/get_real_po_carton_back_list/${
            encodeURIComponent(companyId)}/${
              encodeURIComponent(buyerId)}/${
                encodeURIComponent(seasonId)}/${
                  encodeURIComponent(styleId)}/${
                    encodeURIComponent(po)}/${
                      encodeURIComponent(color)}/${
                        encodeURIComponent(size)}/${
                          encodeURIComponent(convertType)}`
        )
        .then((res) => {
          var Result = res.data.res;
          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setTotalReceivedCtn(JSON.parse(Result)[0].TotalReceivedCtnQty);
            setTotalChallanCtn(JSON.parse(Result)[0].ChallanCartonQty);
            setTotalAvailableCtn(JSON.parse(Result)[0].TotalBackCarton);

            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "Transfer By",
      field: "TransferBy",
    },
    {
      title: "Transfer Date",
      field: "TransferDateTime",
    },
    {
      title: "Previous COM",
      field: "PreviousCompanyName",
      width: "4px",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "15px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.PreviousCompanyName}
        </div>
      ),
    },
    {
      title: "Previous PO",
      field: "PreviousPoNo",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "15px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.PreviousPoNo}
        </div>
      ),
    },
    {
      title: "Floor",
      field: "FloorName",
      width: "5px",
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
      title: "Available Ctn",
      field: "ReceivedCartonQty",
    },
    {
      title: "TOT PCS",
      field: "PcsQty",
    },
    {
      title: "PCB",
      field: "PerCtnPcs",
    },
    {
      title: "Back Pcs",
      field: "TakePcsQty",
      width: "120px",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyleTabColumn}
            onWheel={(e) => e.target.blur()}
            defaultValue={props.TakePcsQty || ""}
            key={`${Math.floor(Math.random() * 1000)}-min`}
            // key={props.sl - 1}
            onBlur={(e) => {
              debugger;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined ||
                e.target.value == null ||
                parseInt(e.target.value) < 1
              ) {
                var value = 0;
              } else {
                setIsSubmitDisabled(false);
                var vCheckTakeCtnQty =
                  parseInt(e.target.value) / parseInt(props.PerCtnPcs);

                var vCheckPcsQty = true;
                if (parseInt(e.target.value) > parseInt(props.PcsQty)) {
                  vCheckPcsQty = false;
                } else {
                  vCheckPcsQty = true;
                }

                if (Number.isInteger(vCheckTakeCtnQty) && vCheckPcsQty) {
                  setCheckValidated(1);
                  props.TakePcsQty = parseInt(e.target.value);
                  props.TakeCarton = parseInt(vCheckTakeCtnQty);
                  props.cbm = parseFloat(
                    parseInt(vCheckTakeCtnQty) * parseFloat(props.PerCbm)
                  ).toFixed(3);

                  setData((data) => [...data]);

                  //Summation
                  let total = 0;
                  let totalPcs = 0;
                  let totalCbm = 0;
                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                      totalPcs =
                        parseInt(totalPcs) +
                        parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
                      totalCbm =
                        parseFloat(totalCbm) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0) *
                          parseFloat(props.PerCbm);
                    }
                  });

                  setTotalBackCtn(total);
                  setTotalBackPcs(totalPcs);
                  setTotalBackCbm(parseFloat(totalCbm).toFixed(3));
                  // end summation
                } else {
                  setCheckValidated(0);
                  props.TakePcsQty = 0;
                  props.TakeCarton = 0;
                  props.cbm = 0;
                  setData((data) => [...data]);

                  //Summation
                  let total = 0;
                  let totalPcs = 0;
                  let totalCbm = 0;

                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                      totalPcs =
                        parseInt(totalPcs) +
                        parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
                      totalCbm =
                        parseFloat(totalCbm) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0) *
                          parseFloat(props.PerCbm);
                    }
                  });

                  setTotalBackCtn(total);
                  setTotalBackPcs(totalPcs);
                  setTotalBackCbm(parseFloat(totalCbm).toFixed(3));

                  //end summation

                  toast.error(`Carton quantity has fraction value`);
                }
                setData((data) => [...data]);
              }
            }}
          />
        );
      },
    },
    {
      title: "back CTN",
      field: "TakeCarton",
      render: (rowData) => (
        <div
          key={`${Math.floor(Math.random() * 1000)}-min`}
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.TakeCarton}
        </div>
      ),
    },
    {
      title: "Take Cbm",
      field: "cbm",
      render: (rowData) => (
        <div
          key={`${Math.floor(Math.random() * 1000)}-min`}
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(0 255 2)",
          }}
        >
          {rowData.cbm}
        </div>
      ),
    },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "MSU",
      field: "CbmName",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    {
      title: "BUY DATE",
      field: "BuyDate",
    },
    {
      title: "DESTINATION PLACE",
      field: "DestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "Per Ctn Weight",
      field: "PerCartonWeight",
    },
    {
      title: "PACK MST-ID",
      field: "ShipOutPackingMasterId",
    },
    {
      title: "PACK DTL-ID",
      field: "ShipOutPackingDetailsId",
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
      title: "DELIVERY PLACE",
      field: "DeliveryPlace",
    },
  ];

  const handleConvertTypeChange = (e) => {
    setConvertType(e.target.value);

    setData([]);
    setDetailData([]);
    setTotalReceivedCtn(0);
    setTotalChallanCtn(0);
    setTotalAvailableCtn(0);
    setCheckValidated(0);
    setTotalBackCtn(0);
    setTotalBackPcs(0);
    setTotalBackCbm(0);
    setIsSubmitDisabled(true);
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    debugger;

    var total = 0;
    var totalPcs = 0;
    var totalCbm = 0;
    row.forEach((e) => {
      if (parseInt(e.TakePcsQty) > 0) {
        total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
        totalPcs =
          parseInt(totalPcs) + parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
        totalCbm =
          parseFloat(totalCbm) +
          parseInt(e.TakeCarton ? e.TakeCarton : 0) * parseFloat(e.PerCbm);
      }
    });

    setTotalBackCtn(parseInt(total));
    setTotalBackPcs(parseInt(totalPcs));
    setTotalBackCbm(parseFloat(totalCbm).toFixed(3));
    setDetailData([...row]);
  };

  const postAllData = () => {
    debugger;
    var DetailArray = [];
    let vTotalBackCartonQty = 0;

    if (data.length > 0 && detailData.length > 0) {
      data.forEach((elem) => {
        if (
          elem.tableData.checked == true &&
          parseInt(elem.TakePcsQty) > 0 &&
          parseInt(elem.TakeCarton) > 0
        ) {
          vTotalBackCartonQty =
            parseInt(vTotalBackCartonQty) + parseInt(elem.TakeCarton);
          DetailArray.push({
            receiveddetailsid: elem.ReceivedDetailsId,
            transferreceiveddetailsid: elem.TransferReceivedDetailsId,
            backpcsqty: elem.TakePcsQty,
            backcarton: elem.TakeCarton,
            receivedlogid: elem.ReceivedLogId,
            transferlogid: elem.TransferLogId,
            stocktype: convertType,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    if (parseInt(vTotalBackCartonQty) > parseInt(totalAvailableCtn)) {
      toast.error(
        "Back Carton quantity cannot be more than available carton qty"
      );
    } else {
      const masterData = {};
      masterData.id = 0;
      masterData.stocktype = convertType;
      masterData.detaildata = DetailArray;

      const master = { ...masterData, ...globalValue };

      if (DetailArray.length > 0) {
        instance
          .post(
            "RealPoConvert/AddUpdateRealPoCartonBack",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);

              setTimeout(function () {
                resetForm1();
                // backToList();
              }, 1000);
            } else {
              setIsSubmitDisabled(false);
              toast.error(`Data not saved`);
            }
          });
      } else {
        setIsSubmitDisabled(false);
        toast.error(`Details data not found`);
      }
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
            <div className="form-row">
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
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setSeasonOption([]);
                            setSelectedSeason({ value: "", label: "" });
                            setStyleOption([]);
                            setSelectedStyle({ value: "", label: "" });
                            setPoOption([]);
                            setSelectedPo({ value: "", label: "" });
                            setColorOption([]);
                            setSelectedColor({ value: "", label: "" });
                            setSizeOption([]);
                            setSelectedSize({ value: "", label: "" });
                            setConvertType("Normal");
                            setData([]);
                            setDetailData([]);
                            setTotalReceivedCtn(0);
                            setTotalChallanCtn(0);
                            setTotalAvailableCtn(0);
                            setCheckValidated(0);
                            setTotalBackCtn(0);
                            setTotalBackPcs(0);
                            setTotalBackCbm(0);
                            setIsSubmitDisabled(true);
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
                              loadStyle(selectedBuyer.value, e.value, 0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });

                              setSelectedStyle({ value: "", label: "" });
                              setPoOption([]);
                              setSelectedPo({ value: "", label: "" });
                              setColorOption([]);
                              setSelectedColor({ value: "", label: "" });
                              setSizeOption([]);
                              setSelectedSize({ value: "", label: "" });
                              setConvertType("Normal");
                              setData([]);
                              setDetailData([]);
                              setTotalReceivedCtn(0);
                              setTotalChallanCtn(0);
                              setTotalAvailableCtn(0);
                              setCheckValidated(0);
                              setTotalBackCtn(0);
                              setTotalBackPcs(0);
                              setTotalBackCbm(0);
                              setIsSubmitDisabled(true);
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
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),

                              setPoOption([]),
                              setSelectedPo({ value: "", label: "" }),
                              setColorOption([]),
                              setSelectedColor({ value: "", label: "" }),
                              setSizeOption([]),
                              setSelectedSize({ value: "", label: "" }),
                              setConvertType("Normal"),
                              setData([]),
                              setDetailData([]),
                              setTotalReceivedCtn(0),
                              setTotalChallanCtn(0),
                              setTotalAvailableCtn(0),
                              setCheckValidated(0),
                              setTotalBackCtn(0),
                              setTotalBackPcs(0),
                              setTotalBackCbm(0),
                              setIsSubmitDisabled(true),

                              loadPo(
                                selectedBuyer.value,
                                selectedSeason.value,
                                val.value,
                                0
                              )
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
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Real Po No:
                    </label>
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
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),

                              setColorOption([]),
                              setSelectedColor({ value: "", label: "" }),
                              setSizeOption([]),
                              setSelectedSize({ value: "", label: "" }),
                              setConvertType("Normal"),
                              setData([]),
                              setDetailData([]),
                              setTotalReceivedCtn(0),
                              setTotalChallanCtn(0),
                              setTotalAvailableCtn(0),
                              setCheckValidated(0),
                              setTotalBackCtn(0),
                              setTotalBackPcs(0),
                              setTotalBackCbm(0),
                              setIsSubmitDisabled(true),

                              loadColor(val.label)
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
                            value: selectedPo.value,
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
                          options={colorOption ? colorOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedColor({
                                label: val.label,
                                value: val.value,
                              }),
                              loadSize(val.label),

                              setSizeOption([]),
                              setSelectedSize({ value: "", label: "" }),
                              setConvertType("Normal"),
                              setData([]),
                              setDetailData([]),
                              setTotalReceivedCtn(0),
                              setTotalChallanCtn(0),
                              setTotalAvailableCtn(0),
                              setCheckValidated(0),
                              setTotalBackCtn(0),
                              setTotalBackPcs(0),
                              setTotalBackCbm(0),
                              setIsSubmitDisabled(true)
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
                    <label className="control-label required">Size:</label>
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
                          options={sizeOption ? sizeOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedSize({
                                label: val.label,
                                value: val.value,
                              }),

                              setData([]),
                              setDetailData([]),
                              setTotalReceivedCtn(0),
                              setTotalChallanCtn(0),
                              setTotalAvailableCtn(0),
                              setCheckValidated(0),
                              setTotalBackCtn(0),
                              setTotalBackPcs(0),
                              setTotalBackCbm(0),
                              setIsSubmitDisabled(true)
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
                    <label className="control-label">Convert Type:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="radio"
                      value="Normal"
                      checked={convertType === "Normal"}
                      onChange={handleConvertTypeChange}
                    />{" "}
                    Normal
                    <input
                      style={{ marginLeft: "20px" }}
                      type="radio"
                      value="Opening Stock"
                      checked={convertType === "Opening Stock"}
                      onChange={handleConvertTypeChange}
                    />{" "}
                    Opening Stock
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              {data.length > 0 ? (
                <>
                  <div
                    className="form-row col-md-9 bg-info pt-3 ml-1"
                    style={{ borderRadius: "5px" }}
                  >
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-8 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "14px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Received Carton Qty:
                          </label>
                        </div>
                        <div className="col-lg-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalReceivedCtn}
                            ref={register({ required: true })}
                            // onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-8 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "14px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Challan Carton Qty:
                          </label>
                        </div>
                        <div className="col-lg-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalChallanCtn}
                            ref={register({ required: true })}
                            // onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-4">
                      <div className="row">
                        <div className="col-lg-8 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "14px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Available Back Cnt Qty:
                          </label>
                        </div>
                        <div className="col-lg-4">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalAvailableCtn}
                            ref={register({ required: true })}
                            // onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-3">
                    <div className="form-row justify-content-end">
                      <div className="pull-right">
                        <button
                          id="btnAddNew"
                          className="btn btn-primary"
                          style={{ padding: "0.84rem 3.14rem" }}
                          type="button"
                          onClick={getCartonlistForSending}
                        >
                          <i className="fa fa-search"></i>Find
                        </button>
                        <button className="btn btn-danger" onClick={resetForm}>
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
                </>
              ) : (
                <div className="form-group col-md-12">
                  <div className="form-row justify-content-end">
                    <div className="pull-right">
                      <button
                        id="btnAddNew"
                        className="btn btn-primary"
                        style={{ padding: "0.84rem 3.14rem" }}
                        type="button"
                        onClick={getCartonlistForSending}
                      >
                        <i className="fa fa-search"></i>Find
                      </button>
                      <button className="btn btn-danger" onClick={resetForm}>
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
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="REAL PO CONVERT DATA LIST"
                onSelectionChange={handleSelectChange}
                columns={columns}
                data={data}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  showSelectAllCheckbox: false,
                  selectionProps: (rowData) => ({
                    disabled:
                      rowData.PoConvertStatus == "Normal - Real Po" ||
                      rowData.PoConvertStatus == "Opening Stock - Real Po",
                  }),
                  selection: true,
                  showTitle: true,
                  toolbar: true,
                  search: true,
                  paging: false,
                  headerStyle: {
                    position: "static",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    // <--- ADD THIS AND IT WILL WORK
                    height: 10,
                    width: 10,
                    fontSize: "12px",
                    overflow: "hidden",
                    textAlign: "center",
                    position: "sticky",
                    textTransform: "uppercase",
                    paddingTop: "4px",
                    paddingBottom: "4px",
                  },
                  cellStyle: {
                    backgroundColor: "white",
                    color: "black",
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
                  maxBodyHeight: "300px",
                  minBodyHeight: "100px",
                  overflowY: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
              />
            </Grid>
          </Grid>
          <br></br>
          <div
            className="form-row bg-info pt-3"
            style={{ borderRadius: "5px" }}
          >
            <div className="form-group col-md-9">
              <div className="row">
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total Back Carton:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={totalBackCtn}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total Back PCS Qty:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={totalBackPcs}
                    ref={register({ required: true })}
                  />
                </div>
                <div className="col-lg-2 text-right">
                  <label className="control-label">Total Back CBM:</label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={totalBackCbm}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  className="btn btn-primary"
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
      )}
    </>
  );
}
export default RealPoConvertBackProcess;
