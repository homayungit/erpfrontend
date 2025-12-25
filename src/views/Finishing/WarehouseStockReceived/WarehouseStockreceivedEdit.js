import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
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

function WarehouseStockreceivedEdit() {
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

  const { Id } = useParams();
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [totalDisplay, setTotalDisplay] = useState(false);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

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
    // const reloadCount = localStorage.getItem("WarehouseStockreceivedEdit");
    // if (reloadCount < 1) {
    //   localStorage.setItem(
    //     "WarehouseStockreceivedEdit",
    //     String(reloadCount + 1)
    //   );
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("WarehouseStockreceivedEdit");
    // }

    GetMasterByID();
    // loadBuyer();
    // loadStyle(0);
    // loadPo(0);
    // //loadSentFrom();
    loadWarehouseStack();
    // loadWarehouseLine();
  }, []);

  const GetMasterByID = async () => {
    instance
      .post(`WarehouseStockReceived/get_warehouse_stock_received_by_id/${Id}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);

        debugger;
        if (result !== null) {
          setMasterId(result[0].id);
          setSendDate(result[0].ReceivedDate);

          var vArray = result[0].details;

          var total = 0;
          vArray.forEach((element) => {
            total = total + parseInt(element.CartonQty);
          });

          setTotalBalance(total);
          setData(vArray);
          setDetailData(vArray);
          setIsSubmitDisabled(false);
          setTotalDisplay(true);
          loadWarehouseLine(vArray[0].CompanyId);
        }
      });
  };

  const loadBuyer = () => {
    return instance
      .post(`Common/get_ppc_buyer`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    instance
      .post(`Common/get_ppc_season/${
        encodeURIComponent(value)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  const loadStyle = (styleName) => {
    //debugger;
    var param1 = styleName ? styleName : 0;

    instance
      .post(`Common/get_send_finish_goods_style/${param1}`)
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (po) => {
    var param1 = po ? po : 0;

    instance
      .post(`Common/get_send_finish_goods_po/${param1}`)
      .then((res) => setPoOption(res.data.res));
  };

  const loadSentFrom = () => {
    instance
      .post(`Common/get_floor_id`)
      .then((res) => setSendFromOption(res.data.res));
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

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    //debugger
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.ReceivedQty);
    });

    setTotalBalance(parseInt(total));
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
      title: "RECEIVED DETAIL ID",
      field: "receivedDetailId",
      hidden: true,
    },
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
      title: "PO",
      field: "PoNo",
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
      title: "PCS QTY",
      field: "PcsQty",
    },
    {
      title: "PCB",
      field: "PcsPerCarton",
    },
    {
      title: "TOTAL CARTON",
      field: "CartonQty",
    },
    {
      title: "AVAILABLE CARTON",
      field: "totalSendCartonQty",
    },
    // {
    //   title: "PREVIOUS TOTAL",
    //   field: "PreviousTotal",
    // },
    // {
    //   title: "SEND CARTON QTY",
    //   field: "totalSendCartonQty",
    // },
    // {
    //   title: "PREVIOUS TOTAL",
    //   field: "PreviousReceivedTotalQty",
    // },
    {
      title: "TAKE CARTON",
      field: "ReceivedQty",
      render: (props, olddata) => {
        return (
          <div>
            {parseInt(props.DeliveryCartonQty) > 0 ? (
              props.ReceivedQty
            ) : (
              <input
                type="number"
                style={inputStyleTabColumn}
                defaultValue={props.ReceivedQty}
                // readOnly={props.ScanStatus == "Scan" ? true : false}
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
                    props.ReceivedQty = parseInt(checkBalance);
                    e.target.value = parseInt(checkBalance);
                    setData((data) => [...data]);

                    //Calculation totl send carton
                    var total = 0;
                    data.forEach((e) => {
                      if (e.tableData.checked) {
                        total = parseInt(total) + parseInt(e.ReceivedQty);
                      }
                    });
                    setTotalBalance(parseInt(total));

                    toast.error(
                      "Send Carton value cannot be more than total quantity"
                    );
                  } else {
                    props.ReceivedQty = parseInt(value);
                    setData((data) => [...data]);

                    //Calculation totl send carton
                    var total = 0;
                    data.forEach((e) => {
                      if (e.tableData.checked) {
                        total = parseInt(total) + parseInt(e.ReceivedQty);
                      }
                    });
                    setTotalBalance(parseInt(total));
                  }
                }}
              />
            )}
          </div>
        );
      },
    },
    {
      title: "CHALLAN CNT QTY",
      field: "DeliveryCartonQty",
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
      title: "CBM",
      field: "cbm",
    },
    {
      title: "PER CARTON WEIGHT",
      field: "PerCartonWeight",
    },
    {
      title: "SHIP DATE",
      field: "ShipDate",
    },
    // {
    //   title: "PCD",
    //   field: "PCD",
    // },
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
      title: "ITEM STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
    },
    {
      title: "STATUS",
      field: "ScanStatus",
    },
  ];

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.ReceivedQty) >= 0) {
        DetailArray.push({
          id: data.receivedDetailId,
          receivedmasterid: masterId,
          sendingcartonid: data.sendingId ? data.sendingId : 0,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          assortmasterid: data.AssortMasterId,
          assortcartonid: data.AssorCartonId,
          itemstatus: data.ItemStatus,
          companyid: data.CompanyId,
          floorname: data.FloorName,
          buyerid: data.BuyerId,
          seasonid: data.SeasonId.toString(),
          styleid: data.Styleid.toString(),
          operation: "",
          pono: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          sendtoid: 0,
          receivedcartonqty: data.ReceivedQty ? data.ReceivedQty : 0,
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
          shipoutpackingmasterid: data.ShipOutPackingMasterId,
          shipoutpackingdetailsid: data.ShipOutPackingDetailsId,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};
    masterData.id = masterId;
    masterData.receiveddate = sendDate;
    masterData.sendingcartonmasterid = 0;
    masterData.totalcartonreceived = 0;
    masterData.status = 0;
    masterData.comments = "";
    masterData.active = 0;
    masterData.ssogno = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (sendDate) {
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
              setTimeout(function () {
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

  //   if (sendDate) {
  //     if (data.length > 0 && detailData.length > 0) {
  //       //Master data save
  //       data.forEach((data) => {
  //         if (data.tableData.checked) {
  //           totalSendCartonQty =
  //             parseInt(totalSendCartonQty) + parseInt(data.ReceivedQty);
  //         }
  //       });

  //       masterData.id = masterId;
  //       masterData.receiveddate = sendDate;
  //       masterData.sendingcartonmasterid = 0;
  //       masterData.totalcartonreceived = totalSendCartonQty;
  //       masterData.status = 0;
  //       masterData.comments = "";
  //       masterData.active = 0;
  //       masterData.ssogno = 0;

  //       const master = { ...masterData, ...globalValue };
  //       //debugger
  //       instance
  //         .post(
  //           "WarehouseStockReceived/AddUpdateMaster",
  //           JSON.stringify(master)
  //         )
  //         .then((res) => {
  //           var vMasterId = res.data.res;
  //           if (parseInt(vMasterId) > 0) {
  //             data.forEach((data) => {
  //               if (data.tableData.checked) {
  //                 //console.log(data);
  //                 instance
  //                   .post(
  //                     "WarehouseStockReceived/AddUpdateDetails",
  //                     JSON.stringify({
  //                       id: data.receivedDetailId,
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
  //                       receivedcartonqty: data.ReceivedQty,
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
  //                       active: 1,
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
  //                   .then((res) => {
  //                     //toast.success(`Successfully Saved Details!!!`)
  //                   });
  //               }
  //             });

  //             toast.success(`Successfully Updated`);

  //             setTimeout(function () {
  //               backToList();
  //             }, 1200);
  //           } else {
  //             setTimeout(function () {
  //               toast.error(`Data not saved!!!`);
  //             }, 800);
  //           }
  //         });
  //     } else {
  //       setTimeout(function () {
  //         toast.error(`Details data not found!!!`);
  //       }, 800);
  //     }
  //   } else {
  //     toast.error(`Please Enter All Required Fields!!!`);
  //   }
  // };

  const backToList = () => {
    history.goBack();
    reset();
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
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Received Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={sendDate}
                        value={sendDate}
                        onChange={(e) => {
                          setSendDate(e.target.value);
                        }}
                        ref={register({ required: true })}
                        disabled
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3"></div>
              <div className="form-group col-md-3"></div>
              <div className="form-group col-md-3">
                <div className="row  bg-info p-3 mr-3 justify-content-end">
                  <div className="col-lg-6 text-right">
                    <label className="control-label">
                      Total Received Carton:
                    </label>
                  </div>
                  <div className="col-lg-6">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
                paddingTop: "2px",
                paddingBottom: "2px",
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

      {/* <Grid container spacing={1}>
        <Grid item xs={12} style={{ width: "500px" }}>
          <MaterialTable
            title=""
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
              maxBodyHeight: "500px",

              selection: true,
            }}
          />
        </Grid>
      </Grid> */}

      <div>
        <div className="form-row justify-content-end">
          <div className="form-group col-md-4 justify-content-end">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {/* <button
                className="btn btn-primary"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData();
                }}
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Received to update
              </button> */}
              {/* <button className="btn btn-danger" onClick={resetForm}>
                <i className="fa fa-repeat "> </i> Reset
              </button> */}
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
    </>
  );
}
export default WarehouseStockreceivedEdit;
