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

function WarehouseStockreceivedCreate() {
  const history = useHistory();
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

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [searchDisplay, setSearchDisplay] = useState(true);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [challanNo, setSetChallanNo] = useState([]);
  const [selectedChalanNo, setSelectedChalanNo] = useState({
    label: "",
    value: "",
  });

  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({ label: "", value: "" });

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
  const [sendDate, setSendDate] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [totalPcsQty, setPcsQty] = useState(0);
  const [totalCbm, setTotalCbm] = useState(0);

  const [receivedDate, setReceivedDate] = useState("");

  const [sendFromOption, setSendFromOption] = useState([]);
  const [selectedSentFrom, setSelectedSentForm] = useState({
    label: "",
    value: "",
  });

  const [warehouseLine, setWarehouseLine] = useState([]);
  const [selectedWarehouseLine, setSelectedWarehouseLine] = useState({
    label: "",
    value: "",
  });

  const [warehouseStack, setWarehouseStack] = useState([]);
  const [selectedWarehouseStack, setSelectedWarehouseStack] = useState({
    label: "",
    value: "",
  });

  const [selectedWarehouseToStack, setSelectedWarehouseToStack] = useState({
    label: "",
    value: "",
  });

  useEffect(() => {
    // const reloadCount = localStorage.getItem("warehouseShockReceived");
    // if (reloadCount < 1) {
    //   localStorage.setItem("warehouseShockReceived", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("warehouseShockReceived");
    // }

    loadCompany();
    // loadBuyer();
    loadStyle(0, 0, 0, 0, 0);
    loadPo(0, 0, 0, 0, 0, 0);

    loadWarehouseStack();
    // loadWarehouseLine();
    loadChalanNo(0);
    getDate();
  }, []);

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setReceivedDate(today);
  };

  const loadCompany = () => {
    instance
      .post(`WarehouseStockReceived/get_sending_company`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadChalanNo = (challanNo) => {
    instance
      .post(`Common/get_challanno_for_warehouse/${
        encodeURIComponent(challanNo)}`)
      .then((res) => setSetChallanNo(res.data.res));
  };

  const loadFloor = (companyid) => {
    //debugger
    instance
      .post(`WarehouseStockReceived/get_sending_floor/${companyid}`)
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = (floorName) => {
    var companyId = selectedCompany.value;

    instance
      .post(
        `WarehouseStockReceived/get_sending_buyer/${companyId}/${floorName}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var companyId = selectedCompany.value;
    var floorName = selectedFloor.label;

    instance
      .post(
        `WarehouseStockReceived/get_sending_season/${companyId}/${floorName}/${value}`
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (companyId, floorName, buyerId, seasonId, styleName) => {
    //debugger;
    var param1 = companyId ? companyId : 0;
    var param2 = floorName ? floorName : 0;
    var param3 = buyerId ? buyerId : 0;
    var param4 = seasonId ? seasonId : 0;
    var param5 = styleName ? styleName : 0;

    instance
      .post(
        `WarehouseStockReceived/get_sending_style/${param1}/${param2}/${param3}/${param4}/${param5}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (companyId, floorName, buyerId, seasonId, styleId, po) => {
    var param1 = companyId ? companyId : 0;
    var param2 = floorName ? floorName : 0;
    var param3 = buyerId ? buyerId : 0;
    var param4 = seasonId ? seasonId : 0;
    var param5 = styleId ? styleId : 0;
    var param6 = po ? po : 0;

    instance
      .post(
        `WarehouseStockReceived/get_sending_po/${param1}/${param2}/${param3}/${param4}/${param5}/${param6}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const loadWarehouseLine = (companyId) => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_line/${
        encodeURIComponent(companyId)}`)
      .then((res) => setWarehouseLine(res.data.res));
  };

  const loadWarehouseStack = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_stack`)
      .then((res) => setWarehouseStack(res.data.res));
  };

  const getCartonlistForSending = () => {
    debugger;
    var param1 = selectedCompany.value ? selectedCompany.value : 0;
    var param2 = selectedFloor.label ? selectedFloor.label : 0;
    var param3 = selectedBuyer.value ? selectedBuyer.value : 0;
    var param4 = selectedSeason.value ? selectedSeason.value : 0;
    var param5 = selectedStyle.value ? selectedStyle.value : 0;
    var param6 = selectedPo.label ? selectedPo.label : 0;
    var param7 = selectedChalanNo.value ? selectedChalanNo.value : 0;

    // if (param7) {
    setData([]);
    instance
      .post(
        `WarehouseStockReceived/get_warehouse_stock_received_for_sending/${
          encodeURIComponent(param1)}/${
            encodeURIComponent(param2)}/${
              encodeURIComponent(param3)}/${
                encodeURIComponent(param4)}/${
                  encodeURIComponent(param5)}/${
                    encodeURIComponent(param6)}/${
                      encodeURIComponent(param7)}`
      )
      .then((res) => {
        var Result = res.data.res;

        if (Result == null) {
          toast.error(`Data not found!!!`);
        } else {
          setData(JSON.parse(Result));
          setIsSubmitDisabled(false);
          setTotalDisplay(true);
          setSearchDisplay(false);

          var total = 0;
          var totalPcs = 0;
          var totalCbm = 0;
          JSON.parse(Result).forEach((e) => {
            total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
            totalPcs = parseInt(totalPcs) + parseInt(e.PcsQty ? e.PcsQty : 0);
            totalCbm = parseFloat(totalCbm) + parseFloat(e.cbm ? e.cbm : 0);
          });

          setTotalBalance(parseInt(total));
          setPcsQty(parseInt(totalPcs));
          setTotalCbm(parseFloat(totalCbm).toFixed(3));
        }
      });
    // }
    // else {
    //   if (param1 && param2) {
    //     setData([]);
    //     instance
    //       .post(
    //         `WarehouseStockReceived/get_warehouse_stock_received_for_sending/${param1}/${param2}/${param3}/${param4}/${param5}/${param6}/${param7}`
    //       )
    //       .then((res) => {
    //         var Result = res.data.res;

    //         if (Result == null) {
    //           toast.error(`Data not found!!!`);
    //         } else {
    //           setData(JSON.parse(Result));
    //           setIsSubmitDisabled(false);
    //           setTotalDisplay(true);
    //           setSearchDisplay(false);

    //           var total = 0;
    //           JSON.parse(Result).forEach((e) => {
    //             total =
    //               parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
    //           });

    //           setTotalBalance(parseInt(total));
    //         }
    //       });
    //   } else {
    //     toast.error(`Please Enter All Details Required Fields!!!`);
    //   }
    // }
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    debugger;
    var total = 0;
    var totalPcs = 0;
    var totalCbm = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
      totalPcs =
        parseInt(totalPcs) +
        parseInt(e.TakeCarton ? e.TakeCarton : 0) *
          parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
      totalCbm =
        parseFloat(totalCbm) +
        parseInt(e.TakeCarton ? e.TakeCarton : 0) *
          parseFloat(e.PerCbm ? e.PerCbm : 0);
    });

    setTotalBalance(parseInt(total));
    setPcsQty(parseInt(totalPcs));
    setTotalCbm(parseFloat(totalCbm).toFixed(3));
    setDetailData([...row]);
  };

  var columns = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

    //   editComponent: (rowData) => {
    //     return <input type="text" style={inputStyle} disabled />;
    //   },
    // },
    {
      title: "SENDING ID",
      field: "sendingId",
      hidden: true,
    },
    {
      title: "PackingMasterId",
      field: "PackingMasterId",
      hidden: true,
    },
    {
      title: "PackingDetailsId",
      field: "PackingDetailsId",
      hidden: true,
    },
    {
      title: "AssortMasterId",
      field: "AssortMasterId",
      hidden: true,
    },
    {
      title: "AssorCartonId",
      field: "AssorCartonId",
      hidden: true,
    },
    {
      title: "CompanyId",
      field: "CompanyId",
      hidden: true,
    },
    {
      title: "COMPANY",
      field: "Company",
      // hidden: true,
    },
    {
      title: "FLOOR",
      field: "FloorName",
      // hidden: true,
    },
    {
      title: "BUYER",
      field: "Buyer",
    },
    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "BuyerId",
      field: "BuyerId",
      hidden: true,
    },
    {
      title: "SeasonId",
      field: "SeasonId",
      hidden: true,
    },
    {
      title: "Styleid",
      field: "Styleid",
      hidden: true,
    },
    {
      title: "OPERATION",
      field: "Operation",
      hidden: true,
    },
    {
      title: "PO",
      field: "PoNo",
      // hidden: true,
    },
    {
      title: "COLOR",
      field: "ColorId",
    },
    {
      title: "SIZE",
      field: "SizeId",
    },
    {
      title: "TOTAL PCS QTY",
      field: "PcsQty",
    },
    {
      title: "TOTAL CBM",
      field: "cbm",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },

    {
      title: "PER CBM",
      field: "PerCbm",
    },
    {
      title: "TOTAL CARTON",
      field: "CartonQty",
    },
    {
      title: "AVAILABLE CARTON",
      field: "totalSendCartonQty",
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
              var checkBalance = props.totalSendCartonQty;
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
                var totalPcs = 0;
                var totalCbm = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0);
                    totalPcs =
                      parseInt(totalPcs) +
                      parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0) *
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                    totalCbm =
                      parseFloat(totalCbm) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTotalBalance(parseInt(total));
                setPcsQty(parseInt(totalPcs));
                setTotalCbm(parseFloat(totalCbm).toFixed(3));

                toast.error(
                  "Send Carton value cannot be more than total quantity"
                );
              } else {
                props.TakeCarton = parseInt(value);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                var totalPcs = 0;
                var totalCbm = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0);
                    totalPcs =
                      parseInt(totalPcs) +
                      parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0) *
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                    totalCbm =
                      parseFloat(totalCbm) +
                      parseInt(e.TakeCarton ? e.TakeCarton : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTotalBalance(parseInt(total));
                setPcsQty(parseInt(totalPcs));
                setTotalCbm(parseFloat(totalCbm).toFixed(3));
              }
            }}
          />
        );
      },
    },
    {
      title: "RECEIVED CARTON",
      field: "ReceivedQty",
    },
    {
      title: "WAREHOUSE LINE",
      field: "StoreLineId",
      render: (props, olddata) => {
        //debugger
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
                options={warehouseLine ? warehouseLine : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedWarehouseLine({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.StoreLineId = val.label)
                  )
                }
                value={{
                  //  label: selectedWarehouseLine.label,
                  //  value: selectedWarehouseLine.value,
                  label: props.StoreLineId,
                  value: selectedWarehouseLine.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "FROM STACK",
      field: "StackName",
      render: (props, olddata) => {
        //debugger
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
                options={warehouseStack ? warehouseStack : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedWarehouseStack({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.StackName = val.label)
                  )
                }
                value={{
                  // label: selectedWarehouseStack.label,
                  // value: selectedWarehouseStack.value,
                  label: props.StackName,
                  value: selectedWarehouseStack.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "TO STACK",
      left: true,
      field: "ToStackName",
      render: (props, olddata) => {
        //debugger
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
                options={warehouseStack ? warehouseStack : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedWarehouseToStack({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.ToStackName = val.label)
                  )
                }
                value={{
                  // label: selectedWarehouseStack.label,
                  // value: selectedWarehouseStack.value,
                  label: props.ToStackName,
                  value: selectedWarehouseToStack.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "OTHER LOCATIONS",
      field: "Location",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.Location}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.Location = value;
            }}
          />
        );
      },
    },
    {
      title: "MEASUREMENT UNIT",
      field: "cbmName",
    },

    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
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
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
    {
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
  ];

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.TakeCarton) > 0) {
        DetailArray.push({
          id: 0,
          receivedmasterid: 0,
          sendingcartonid: data.sendingId ? data.sendingId : 0,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          buyerid: data.BuyerId,
          seasonid: data.SeasonId,
          styleid: data.Styleid,
          operation: "",
          pono: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          sendtoid: 0,
          receivedcartonqty: data.TakeCarton ? data.TakeCarton : 0,
          pcbid: data.PcbId,
          pcspercarton: data.PcsPerCarton,
          cbmid: data.CbmId,
          receivedback: 0,
          storelineid: data.StoreLineId,
          stack: data.StackName,
          tostack: data.ToStackName,
          location: data.Location,
          comments: "",
          isapproved: 0,
          active: 0,
          ssogno: 0,
          shipdate: data.ShipDate,
          pcd: null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo ? data.ProtoNo : null,
          setcode: data.SetCode ? data.SetCode : null,
          destinationplace: data.DestinationPlace
            ? data.DestinationPlace
            : null,
          deliveryplace: null,
          itemnumber: data.ItemNumber ? data.ItemNumber : null,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          sendmasterid: data.SendMasterId,
          sendchallanno: data.SendChallanNo,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};
    masterData.id = 0;
    masterData.receiveddate = receivedDate;
    masterData.sendingcartonmasterid = 0;
    masterData.totalcartonreceived = 0;
    masterData.status = 0;
    masterData.comments = "";
    masterData.active = 0;
    masterData.ssogno = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (receivedDate) {
      if (data.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "WarehouseStockReceived/AddUpdateMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            debugger;
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              // setIsSubmitDisabled(true);
              setTimeout(function () {
                resetForm();
                backToList();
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
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  // const postAllData = () => {
  //   //debugger;
  //   var totalSendCartonQty = 0;
  //   var masterData = {};

  //   if (receivedDate) {
  //     if (data.length > 0 && detailData.length > 0) {
  //       //Master data save
  //       data.forEach((data) => {
  //         if (data.tableData.checked) {
  //           totalSendCartonQty =
  //             parseInt(totalSendCartonQty) +
  //             parseInt(data.TakeCarton ? data.TakeCarton : 0);
  //         }
  //       });

  //       masterData.id = 0;
  //       masterData.receiveddate = receivedDate;
  //       masterData.sendingcartonmasterid = 0;
  //       masterData.totalcartonreceived = totalSendCartonQty;
  //       masterData.status = 0;
  //       masterData.comments = "";
  //       masterData.active = 0;
  //       masterData.ssogno = 0;

  //       const master = { ...masterData, ...globalValue };
  //       //debugger;
  //       instance
  //         .post(
  //           "WarehouseStockReceived/AddUpdateMaster",
  //           JSON.stringify(master)
  //         )
  //         .then((res) => {
  //           var masterId = res.data.res;
  //           if (parseInt(masterId) > 0) {
  //             data.forEach((data) => {
  //               if (data.tableData.checked) {
  //                 //console.log(data);
  //                 instance
  //                   .post(
  //                     "WarehouseStockReceived/AddUpdateDetails",
  //                     JSON.stringify({
  //                       id: 0,
  //                       receivedmasterid: masterId,
  //                       sendingcartonid: data.sendingId,
  //                       companyid: data.CompanyId,
  //                       floorname: data.FloorName,
  //                       buyerid: data.BuyerId,
  //                       seasonid: data.SeasonId,
  //                       styleid: data.Styleid,
  //                       operation: data.Operation,
  //                       pono: data.PoNo,
  //                       color: data.ColorId,
  //                       size: data.SizeId,
  //                       sendtoid: 0,
  //                       receivedcartonqty: data.TakeCarton
  //                         ? data.TakeCarton
  //                         : 0,
  //                       pcbid: data.PcbId,
  //                       pcspercarton: data.PcsPerCarton,
  //                       cbmid: data.CbmId,
  //                       receivedback: 0,
  //                       storelineid: data.StoreLineId,
  //                       stack: data.StackName,
  //                       tostack: data.ToStackName,
  //                       location: data.Location,
  //                       comments: "",
  //                       isapproved: 0,
  //                       active: 0,
  //                       ssogno: 0,
  //                       shipdate: data.ShipDate,
  //                       pcd: data.PCD ? data.PCD : "",
  //                       buydate: data.BuyDate,
  //                       protono: data.ProtoNo,
  //                       setcode: data.SetCode,
  //                       destinationplace: data.DestinationPlace,
  //                       deliveryplace: "",
  //                       itemnumber: data.ItemNumber,
  //                       percartonweight: data.PerCartonWeight
  //                         ? data.PerCartonWeight.toString()
  //                         : "",
  //                       sendmasterid: data.SendMasterId,
  //                       sendchallanno: data.SendChallanNo,
  //                       userid: globalValue.userid,
  //                       adloginid: globalValue.adloginid,
  //                     })
  //                   )
  //                   .then((res) => {});
  //               }
  //             });

  //             toast.success(`Successfully Saved`);

  //             setTimeout(function () {
  //               resetForm();
  //               backToList();
  //             }, 1000);
  //           } else {
  //             setTimeout(function () {
  //               toast.error(`Data not saved!!!`);
  //             }, 1000);
  //           }
  //         });
  //     } else {
  //       setTimeout(function () {
  //         toast.error(`Details data not found!!!`);
  //       }, 1000);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

  const resetForm = (e) => {
    setSelectedChalanNo({ label: "", value: "" });
    // setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });
    setFloorOption([]);
    setSelectedFloor({ label: "", value: "" });
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setSendDate("");
    setReceivedDate("");

    loadBuyer();
    loadStyle(0, 0, 0, 0, 0);
    loadPo(0, 0, 0, 0, 0, 0);

    getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
    setSearchDisplay(true);

    setTotalBalance(0);
    setPcsQty(0);
    setTotalCbm(0);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      <ToastLoad />

      {searchDisplay && (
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
                      <label className="control-label">Challan No:</label>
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
                            options={challanNo ? challanNo : []}
                            onChange={(val) => {
                              debugger;
                              onChange(
                                (val.value, val.label),
                                setSelectedChalanNo({
                                  label: val.label,
                                  value: val.value,
                                })
                              );
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadChalanNo(e);
                              }
                            }}
                            value={{
                              label: selectedChalanNo.label,
                              value: selectedChalanNo.value,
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
                      {selectedChalanNo.value ? (
                        <label className="control-label">Company:</label>
                      ) : (
                        <label className="control-label required">
                          Company:
                        </label>
                      )}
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
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setFloorOption([]);
                              setSelectedFloor({ label: "", value: "" });
                              setBuyerOption([]);
                              setSelectedBuyer({ label: "", value: "" });
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              // setStyleOption([]);
                              // setSelectedStyle({ label: "", value: "" });

                              // setPoOption([]);
                              // setSelectedPo({ label: "", value: "" });

                              loadFloor(e.value);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              loadWarehouseLine(e.value);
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
                      {selectedChalanNo.value ? (
                        <label className="control-label">Floor:</label>
                      ) : (
                        <label className="control-label required">Floor:</label>
                      )}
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
                            options={floorOption}
                            onChange={(e) => {
                              onChange(e.label);
                              setBuyerOption([]);
                              setSelectedBuyer({ label: "", value: "" });
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });
                              // setStyleOption([]);
                              // setSelectedStyle({ label: "", value: "" });
                              // setPoOption([]);
                              // setSelectedPo({ label: "", value: "" });

                              loadBuyer(e.label);
                              setSelectedFloor({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedFloor.value,
                              label: selectedFloor.label,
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
                      <label className="control-label">Buyer:</label>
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
                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });

                              handleChangeBuyer(e.value);
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              //setStyleOption([]);
                              //setSelectedStyle({ label: "", value: "" });
                              //setPoOption([]);
                              //setSelectedPo({ label: "", value: "" });
                              // setColorOption([]);
                              // setSelectedColor({ label: "", value: "" });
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
              </div>
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label">
                        Season :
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
                                loadStyle(
                                  selectedCompany.value,
                                  selectedFloor.label,
                                  selectedBuyer.value,
                                  e.value,
                                  0
                                );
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
                                //setPoOption([]),
                                //setSelectedPo({ label: "", value: "" }),
                                //handleChangeStyle(selectedBuyer.value,selectedSeason.value,val.value),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                }),
                                loadPo(
                                  selectedCompany.value,
                                  selectedFloor.label,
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
                                  selectedCompany.value,
                                  selectedFloor.label,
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
                                // setColorOption([]),
                                // setSelectedColor({ label: "", value: "" }),

                                //handleChangePo(val.label),
                                setSelectedPo({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                loadPo(
                                  selectedCompany.value,
                                  selectedFloor.label,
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
                  <div className="form-row justify-content-end">
                    <div
                      className="pull-right"
                      // style={{ marginRight: "1.5em" }}
                    >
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
            </div>
          </div>
        </div>
      )}

      {totalDisplay && (
        <div className="card">
          <div>
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4 control-label required">
                        Received Date:
                      </label>
                      <div className="col-md-8">
                        <input
                          type="date"
                          style={inputStyle}
                          name="date"
                          id="date"
                          defaultValue={receivedDate}
                          value={receivedDate}
                          onChange={(e) => {
                            setReceivedDate(e.target.value);
                          }}
                          ref={register({ required: true })}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-1"></div>
                <div className="form-group col-md-8">
                  <div className="row  bg-info p-3 mr-3 ">
                    <div className="col-lg-2 text-right">
                      <label className="control-label">Total Carton Qty:</label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalBalance}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">Total PCS Qty:</label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalPcsQty}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">Total CBM:</label>
                    </div>
                    <div className="col-lg-2">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="totalIssueQty"
                        min="0"
                        step="0.01"
                        value={totalCbm}
                        ref={register({ required: true })}
                        onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  maxBodyHeight: "580px",
                  minBodyHeight: "300px",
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
                  Received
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
      )}
    </>
  );
}
export default WarehouseStockreceivedCreate;
