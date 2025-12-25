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
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";

function WHSeasonTransferCreate() {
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
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "rgb(215 195 207)",
    fontWeight: "bold",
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

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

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
  const [transferSeasonOption, setTransferSeasonOption] = useState([]);
  const [selectedTransferSeason, setSelectedTransferSeason] = useState({
    label: "",
    value: "",
  });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [transferStyleOption, setTransferStyleOption] = useState([]);
  const [selectedTransferStyle, setSelectedTransferStyle] = useState({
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

  const [transferPoNo, setTransferPoNo] = useState();
  const [totalBalance, setTotalBalance] = useState(0);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [findCompanyOption, setFindCompanyOption] = useState([]);
  const [selectedCompanyFind, setSelectedCompanyFind] = useState({
    label: "",
    value: "",
  });

  const [convertType, setConvertType] = useState("Normal");



  useEffect(() => {
    // const reloadCount = localStorage.getItem("WHSeasonTransferCreate");
    // if (reloadCount < 1) {
    //   localStorage.setItem("WHSeasonTransferCreate", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("WHSeasonTransferCreate");
    // }

    loadBuyer();
    loadCompany();
  }, []);

  const loadCompany = () => {
    return instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
      setFindCompanyOption(res.data.res);
    });
  };

  const loadBuyer = () => {
    instance
      .post(`CustomInformation/GetFinWarehouseBuyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`CustomInformation/GetFinWarehouseSeasonByBuyer/${
        encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeTransferCompany = (value) => {
    instance
      .post(`CustomInformation/GetFinWhSeasonByCompany/${
        encodeURIComponent(value)}`)
      .then((res) => setTransferSeasonOption(res.data.res));
  };

  const loadStyle = (buyerId, seasonId, styleName) => {
    debugger;
    var param1 = buyerId ? buyerId : 0;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(`Challan/GetFinWarehouseStyle/${
        encodeURIComponent(param1)}/${
          encodeURIComponent(param2)}/${
            encodeURIComponent(param3)}`)
      .then((res) => {
        setStyleOption(res.data.res);
      });
  };

  const loadTransferStyle = (seasonId) => {
    debugger;
    // var param1 = buyerId ? buyerId : 0;
    var param1 = seasonId ? seasonId : 0;
    // var param3 = styleName ? styleName : 0;

    instance.post(`Common/get_style_by_season/${
      encodeURIComponent(param1)}`).then((res) => {
      setTransferStyleOption(res.data.res);
    });
  };

  const loadColor = (param3) => {
    debugger;
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value;

    instance
      .post(`RealPoConvert/get_whreceived_color/${
        encodeURIComponent(param1)}/${
          encodeURIComponent(param2)}/${
            encodeURIComponent(param3)}`)
      .then((res) => setColorOption(res.data.res));
  };

  const loadSize = (param4) => {
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value;
    var param3 = selectedStyle.value;

    instance
      .post(
        `RealPoConvert/get_whreceived_size/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}/${
                encodeURIComponent(param4)}`
      )
      .then((res) => setSizeOption(res.data.res));
  };

  const getCartonlistForSending = () => {
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value;
    var param3 = selectedStyle.value ? selectedStyle.value : 0;
    var param4 = selectedColor.label ? selectedColor.label : "0";
    var param5 = selectedSize.label ? selectedSize.label : "0";
    var param6 = selectedCompanyFind.value;
    setData([]);

    if (param1 && param2 && convertType && param6) {
      debugger;
      instance
        .post(
          `WHSeasonTransfer/get_whreceived_transfer_season/${
            encodeURIComponent(param1)}/${
              encodeURIComponent(param2)}/${
                encodeURIComponent(param3)}/${
                  encodeURIComponent(param4)}/${
                    encodeURIComponent(param5)}/${
                      encodeURIComponent(convertType)}/${
                        encodeURIComponent(param6)}`
        )
        .then((res) => {
          var Result = res.data.res;
          var Result1 = JSON.parse(Result);

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setIsSubmitDisabled(false);

            var total = 0;
            JSON.parse(Result).forEach((e) => {
              total =
                parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
            });

            setTotalBalance(parseInt(total));
          }
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    //debugger;
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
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
      title: "STATUS",
      field: "PoConvertStatus",
      render: (rowData) => (
        <div
          style={{
            color:
              rowData.PoConvertStatus == "Opening Stock" ? "Blue" : "#EE0002",
          }}
        >
          {rowData.PoConvertStatus}
        </div>
      ),
    },
    {
      title: "COMPANY",
      field: "CompanyName",
    },
    {
      title: "Floor",
      field: "FloorName",
    },
    {
      title: "STYLE",
      field: "StyleName",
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
      title: "PO",
      field: "Po",
      // hidden: true,
    },
    {
      title: "PCS QTY",
      field: "PcsQty",
    },
    {
      title: "PCB",
      field: "PerCtnPcs",
    },
    {
      title: "AVAILABLE CARTON",
      field: "AvailableCtnQty",
    },
    {
      title: "TAKE CARTON",
      field: "TakeCarton",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.TakeCarton}
            onChange={(e) => {
              var checkBalance = props.AvailableCtnQty;
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              //debugger
              if (parseInt(value) > parseInt(checkBalance)) {
                props.TakeCarton = parseInt(checkBalance);
                e.target.value = parseInt(checkBalance);
                setData((data) => [...data]);

                //Calculation total send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0);
                  }
                });
                setTotalBalance(parseInt(total));

                toast.error(
                  "Transfer Carton value cannot be more than total quantity"
                );
              } else {
                props.TakeCarton = parseInt(value);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0);
                  }
                });
                setTotalBalance(parseInt(total));
              }
            }}
          />
        );
      },
    },
    {
      title: "MSU",
      field: "CbmName",
    },
    {
      title: "CBM",
      field: "cbm",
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
  ];

  const postAllData = () => {
    debugger;
    if (selectedStyle.label) {
      if (convertType == "Normal") {
        var totalSendCartonQty = 0;
        var masterData = {};

        if (
          selectedCompanyFind.value &&
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedCompany.value &&
          selectedTransferSeason.value &&
          selectedTransferStyle.value > 0
        ) {
          if (data.length > 0 && detailData.length > 0) {
            //Master data save
            masterData.id = 0;
            masterData.sendingcartonmasterid = 0;
            masterData.totalcartonreceived = 0;
            masterData.status = 0;
            masterData.comments = "";
            masterData.active = 0;
            masterData.ssogno = 0;

            const master = { ...masterData, ...globalValue };

            instance
              .post(
                "WHSeasonTransfer/AddUpdateSeasonTransferMaster",
                JSON.stringify(master)
              )
              .then((res) => {
                debugger;
                var masterId = res.data.res;
                if (parseInt(masterId) > 0) {
                  data.forEach((data) => {
                    if (data.tableData.checked) {
                      console.log(data);
                      instance
                        .post(
                          "WHSeasonTransfer/AddUpdateSeasonTransferDetails",
                          JSON.stringify({
                            id: 0,
                            receivedmasterid: masterId,
                            transferpono: transferPoNo,
                            transfercompanyid: selectedCompany.value,
                            transferseasonid: selectedTransferSeason.value,
                            transferstyleid: selectedTransferStyle.value,
                            companyid: data.CompanyId,
                            buyerid: selectedBuyer.value,
                            seasonid: selectedSeason.value,
                            styleid: data.StyleId,
                            pono: data.Po,
                            color: data.Color,
                            size: data.Size,
                            receivedcartonqty: data.TakeCarton,
                            pcbid: data.PcbId,
                            pcspercarton: data.PerCtnPcs,
                            cbmid: data.CbmId,
                            shipdate: data.ShipDate,
                            buydate: data.BuyDate,
                            protono: data.ProtoNo,
                            setcode: data.SetCode,
                            destinationplace: data.DestinationPlace,
                            deliveryplace: "",
                            itemnumber: data.ItemNumber,
                            percartonweight: data.PerCartonWeight
                              ? data.PerCartonWeight.toString()
                              : "0",

                            packingmasterid: data.ShipOutPackingMasterId,
                            packingdetailsid: data.ShipOutPackingDetailsId,
                            itemstatus: data.ItemStatus,
                            floorname: data.FloorName,

                            comments: "",
                            active: 0,
                            ssogno: 0,
                            userid: globalValue.userid,
                            adloginid: globalValue.adloginid,
                          })
                        )
                        .then((res) => {});
                    }
                  });

                  toast.success(`Successfully Transfer`);

                  setTimeout(function () {
                    resetForm();
                  }, 1000);
                } else {
                  setTimeout(function () {
                    toast.error(`Data not saved!!!`);
                  }, 1000);
                }
              });
          } else {
            setTimeout(function () {
              toast.error(`Details data not found!!!`);
            }, 1000);
          }
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
      } else if (convertType == "Opening Stock") {
        if (
          selectedCompanyFind.value &&
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedCompany.value &&
          selectedTransferSeason.value &&
          selectedTransferStyle.value > 0
        ) {
          if (data.length > 0 && detailData.length > 0) {
            data.forEach((data) => {
              if (data.tableData.checked) {
                instance
                  .post(
                    "WHSeasonTransfer/AddUpdateOpeningStockSeasonTransferMaster",
                    JSON.stringify({
                      id: 0,
                      transfercompanyid: selectedCompany.value,
                      buyerid: selectedBuyer.value,
                      transferseasonid: selectedTransferSeason.value,
                      transferstyle: selectedTransferStyle.label,
                      style: data.StyleName,
                      color: data.Color,
                      po: data.Po,
                      active: 1,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {
                    var OpeningStockMasterId = res.data.res;

                    instance
                      .post(
                        "WHSeasonTransfer/AddUpdateOpeningStockSeasonTransferDetails",
                        JSON.stringify({
                          id: 0,
                          openingstockmasterid: parseInt(OpeningStockMasterId),
                          size: data.Size,
                          totalcarton: data.TakeCarton,
                          pcspercarton: data.PerCtnPcs,
                          totalpcsqty: data.PcsQty,
                          cbmid: data.CbmId,
                          //totalcbm: 0,
                          shipdate: data.ShipDate,
                          buydate: data.BuyDate,
                          setcode: data.SetCode,
                          destinationplace: data.DestinationPlace,
                          protono: data.ProtoNo,
                          itemnumber: data.ItemNumber,
                          active: 1,
                          previousmasterid: data.MasterId,
                          transfercompany: selectedCompany.value,
                          transferseasonid: selectedTransferSeason.value,
                          transferstyleid: selectedTransferStyle.value,
                          transferstylename: selectedTransferStyle.label,
                          pono: data.Po,
                          styleid: data.StyleId,
                          StyleName: data.StyleName,

                          packingmasterid: data.ShipOutPackingMasterId,
                          packingdetailsid: data.ShipOutPackingDetailsId,
                          itemstatus: data.ItemStatus,

                          userid: globalValue.userid,
                          adloginid: globalValue.adloginid,
                        })
                      )
                      .then((res) => {});
                  });
              }
            });

            toast.success(`Successfully Transfer`);

            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            setTimeout(function () {
              toast.error(`Details data not found!!!`);
            }, 1000);
          }
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
      } else {
        setTimeout(function () {
          toast.error(`Data not saved!!!`);
        }, 1000);
      }
    } else {
      if (convertType == "Normal") {
        var totalSendCartonQty = 0;
        var masterData = {};

        if (
          selectedCompanyFind.value &&
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedCompany.value &&
          selectedTransferSeason.value
        ) {
          if (data.length > 0 && detailData.length > 0) {
            //Master data save

            masterData.id = 0;
            masterData.sendingcartonmasterid = 0;
            masterData.totalcartonreceived = 0;
            masterData.status = 0;
            masterData.comments = "";
            masterData.active = 0;
            masterData.ssogno = 0;

            const master = { ...masterData, ...globalValue };

            instance
              .post(
                "WHSeasonTransfer/AddUpdateSeasonTransferMaster",
                JSON.stringify(master)
              )
              .then((res) => {
                debugger;
                var masterId = res.data.res;
                if (parseInt(masterId) > 0) {
                  data.forEach((data) => {
                    if (data.tableData.checked) {
                      console.log(data);
                      instance
                        .post(
                          "WHSeasonTransfer/AddUpdateSeasonTransferDetails",
                          JSON.stringify({
                            id: 0,
                            receivedmasterid: masterId,
                            transferpono: transferPoNo,
                            transfercompanyid: selectedCompany.value,
                            transferseasonid: selectedTransferSeason.value,
                            transferstyleid: selectedTransferStyle.value
                              ? selectedTransferStyle.value
                              : data.StyleId,
                            companyid: data.CompanyId,
                            buyerid: selectedBuyer.value,
                            seasonid: selectedSeason.value,
                            styleid: data.StyleId,
                            pono: data.Po,
                            color: data.Color,
                            size: data.Size,
                            receivedcartonqty: data.TakeCarton,
                            pcbid: data.PcbId,
                            pcspercarton: data.PerCtnPcs,
                            cbmid: data.CbmId,
                            shipdate: data.ShipDate,
                            buydate: data.BuyDate,
                            protono: data.ProtoNo,
                            setcode: data.SetCode,
                            destinationplace: data.DestinationPlace,
                            deliveryplace: "",
                            itemnumber: data.ItemNumber,
                            percartonweight: data.PerCartonWeight
                              ? data.PerCartonWeight.toString()
                              : "0",

                            packingmasterid: data.ShipOutPackingMasterId,
                            packingdetailsid: data.ShipOutPackingDetailsId,
                            itemstatus: data.ItemStatus,
                            floorname: data.FloorName,

                            comments: "",
                            active: 0,
                            ssogno: 0,
                            userid: globalValue.userid,
                            adloginid: globalValue.adloginid,
                          })
                        )
                        .then((res) => {});
                    }
                  });

                  toast.success(`Successfully Transfer`);

                  setTimeout(function () {
                    resetForm();
                  }, 1000);
                } else {
                  setTimeout(function () {
                    toast.error(`Data not saved!!!`);
                  }, 1000);
                }
              });
          } else {
            setTimeout(function () {
              toast.error(`Details data not found!!!`);
            }, 1000);
          }
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
      } else if (convertType == "Opening Stock") {
        if (
          selectedCompanyFind.value &&
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedCompany.value &&
          selectedTransferSeason.value
        ) {
          if (data.length > 0 && detailData.length > 0) {
            data.forEach((data) => {
              if (data.tableData.checked) {
                instance
                  .post(
                    "WHSeasonTransfer/AddUpdateOpeningStockSeasonTransferMaster",
                    JSON.stringify({
                      id: 0,
                      transfercompanyid: selectedCompany.value,
                      buyerid: selectedBuyer.value,
                      transferseasonid: selectedTransferSeason.value,
                      // transferstyle: selectedTransferStyle.label,
                      style: data.StyleName,
                      color: data.Color,
                      po: data.Po,
                      active: 1,
                      userid: globalValue.userid,
                      adloginid: globalValue.adloginid,
                    })
                  )
                  .then((res) => {
                    var OpeningStockMasterId = res.data.res;

                    instance
                      .post(
                        "WHSeasonTransfer/AddUpdateOpeningStockSeasonTransferDetails",
                        JSON.stringify({
                          id: 0,
                          openingstockmasterid: parseInt(OpeningStockMasterId),
                          size: data.Size,
                          totalcarton: data.TakeCarton,
                          pcspercarton: data.PerCtnPcs,
                          totalpcsqty: data.PcsQty,
                          cbmid: data.CbmId,
                          //totalcbm: 0,
                          shipdate: data.ShipDate,
                          buydate: data.BuyDate,
                          setcode: data.SetCode,
                          destinationplace: data.DestinationPlace,
                          protono: data.ProtoNo,
                          itemnumber: data.ItemNumber,
                          active: 1,
                          previousmasterid: data.MasterId,
                          transfercompany: selectedCompany.value,
                          transferseasonid: selectedTransferSeason.value,
                          transferstyleid: selectedTransferStyle.value
                            ? selectedTransferStyle.value
                            : data.StyleId,
                          transferstylename: selectedTransferStyle.label
                            ? selectedTransferStyle.label
                            : data.StyleName,
                          pono: data.Po,
                          styleid: data.StyleId,
                          StyleName: data.StyleName,

                          packingmasterid: data.ShipOutPackingMasterId,
                          packingdetailsid: data.ShipOutPackingDetailsId,
                          itemstatus: data.ItemStatus,

                          userid: globalValue.userid,
                          adloginid: globalValue.adloginid,
                        })
                      )
                      .then((res) => {});
                  });
              }
            });

            toast.success(`Successfully Transfer`);

            setTimeout(function () {
              resetForm();
            }, 1000);
          } else {
            setTimeout(function () {
              toast.error(`Details data not found!!!`);
            }, 1000);
          }
        } else {
          toast.error(`Please Enter All Required Fields!!!`);
        }
      } else {
        setTimeout(function () {
          toast.error(`Data not saved!!!`);
        }, 1000);
      }
    }
  };

  const resetForm = (e) => {
    setTransferSeasonOption([]);
    setSelectedTransferSeason({ label: "", value: "" });
    setTransferStyleOption([]);
    setSelectedTransferStyle({ label: "", value: "" });
    setSelectedCompany({ label: "", value: "" });
    setTotalBalance(0);
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    // setConvertType("Normal");
  };

  const handleConvertTypeChange = (e) => {
    setTotalBalance(0);
    setData([]);
    setDetailData([]);
    setConvertType(e.target.value);
  };

  const backToList = () => {
    history.goBack();
    reset();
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
                      <label className="control-label required">Company:</label>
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
                            options={findCompanyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setSelectedCompanyFind({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCompanyFind.value,
                              label: selectedCompanyFind.label,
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
                              setSeasonOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setStyleOption([]);
                              setSelectedColor({ label: "", value: "" });
                              setColorOption([]);
                              setSelectedSize({ label: "", value: "" });
                              setSizeOption([]);
                              setTransferPoNo("");
                              setTotalBalance(0);
                              setIsSubmitDisabled(false);
                              setData([]);
                              setDetailData([]);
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
                                setSelectedColor({ label: "", value: "" });
                                setColorOption([]);
                                setSelectedSize({ label: "", value: "" });
                                setSizeOption([]);
                                setTransferPoNo("");
                                setTotalBalance(0);
                                setIsSubmitDisabled(false);
                                setData([]);
                                setDetailData([]);
                                loadStyle(selectedBuyer.value, e.value, 0);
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
                      <label className="control-label">Style:</label>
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
                                setSelectedColor({ label: "", value: "" }),
                                setColorOption([]),
                                setSelectedSize({ label: "", value: "" }),
                                setSizeOption([]),
                                setTransferPoNo(""),
                                setTotalBalance(0),
                                setIsSubmitDisabled(false),
                                setData([]),
                                setDetailData([]),
                                loadColor(val.value)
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
                                setSizeOption([]),
                                setTransferPoNo(""),
                                setTotalBalance(0),
                                setIsSubmitDisabled(false),
                                setData([]),
                                setDetailData([]),
                                loadSize(val.value)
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
                                setTransferPoNo(""),
                                setTotalBalance(0),
                                setIsSubmitDisabled(false),
                                setData([]),
                                setDetailData([])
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
                      <label className="control-label">Transfer Type:</label>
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
              </div>
              <div className="form-row">
                {data.length > 0 && (
                  <div className="form-row col-md-12 bg-info pt-3 ml-1">
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label
                            className="control-label required"
                            style={{
                              fontSize: "15px",
                            }}
                          >
                            Transfer Company:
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
                                options={companyOption}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedCompany({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  setSelectedTransferSeason({
                                    label: "",
                                    value: "",
                                  });
                                  setTransferStyleOption([]);
                                  setSelectedTransferStyle({
                                    label: "",
                                    value: "",
                                  });
                                  handleChangeTransferCompany(e.value);
                                  setIsSubmitDisabled(false);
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
                        <div className="col-lg-5 text-right">
                          <label
                            className="control-label required"
                            style={{
                              fontSize: "15px",
                            }}
                          >
                            Transfer Season:
                          </label>
                        </div>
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
                                options={transferSeasonOption}
                                onChange={(e) => {
                                  debugger;
                                  onChange(e.label);

                                  setSelectedTransferSeason({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  // setTotalBalance(0);
                                  setIsSubmitDisabled(false);
                                  // setData([]);
                                  // setDetailData([]);
                                  loadTransferStyle(e.value);
                                }}
                                value={{
                                  value: selectedTransferSeason.value,
                                  label: selectedTransferSeason.label,
                                }}
                              />
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-4 text-right">
                          {selectedStyle.label ? (
                            <label className="control-label required">
                              Transfer Style:
                            </label>
                          ) : (
                            <label className="control-label">
                              Transfer Style:
                            </label>
                          )}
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
                                options={
                                  transferStyleOption ? transferStyleOption : []
                                }
                                onChange={(val) =>
                                  onChange(
                                    (val.value, val.label),
                                    setSelectedTransferStyle({
                                      label: val.label,
                                      value: val.value,
                                    }),
                                    setIsSubmitDisabled(false)

                                    // setSelectedColor({ label: "", value: "" }),
                                    // setColorOption([]),
                                    // setSelectedSize({ label: "", value: "" }),
                                    // setSizeOption([]),
                                    // setTransferPoNo(""),
                                    // setTotalBalance(0),
                                    // setIsSubmitDisabled(false),
                                    // setData([]),
                                    // setDetailData([]),
                                    // loadColor(val.value)
                                  )
                                }
                                value={{
                                  label: selectedTransferStyle.label,
                                  value: selectedTransferStyle.value,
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
                        <div className="col-lg-5 text-right">
                          <label
                            className="control-label"
                            style={{
                              // fontSize: "14px",
                              fontWeight: "bold",
                              color: "blue",
                            }}
                          >
                            Total Transfer Carton:
                          </label>
                        </div>
                        <div className="col-lg-6">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={totalBalance}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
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
                  title=""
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
                    showTitle: false,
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
                    maxBodyHeight: "500px",
                    minBodyHeight: "450px",
                    overflowY: "inherit",
                    actionsColumnIndex: -1,
                    addRowPosition: "first",
                  }}
                />
              </Grid>
            </Grid>
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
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
                    Transfer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default WHSeasonTransferCreate;
