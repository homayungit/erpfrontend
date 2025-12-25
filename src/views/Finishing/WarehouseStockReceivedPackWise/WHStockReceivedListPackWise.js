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

function WHStockReceivedListPackWise() {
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
  const [lineCompanyOption, setLineCompanyOption] = useState([]);
  const [selectedLineCompany, setSelectedLineCompany] = useState({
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
  const [packingType, setPackingType] = useState("Solid");

  useEffect(() => {
    // const reloadCount = localStorage.getItem("WHStockReceivedListPackWise");
    // if (reloadCount < 1) {
    //   localStorage.setItem(
    //     "WHStockReceivedListPackWise",
    //     String(reloadCount + 1)
    //   );
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("WHStockReceivedListPackWise");
    // }

    loadCompany();
    // loadBuyer();
    loadStyle(0, 0, 0, 0, 0);
    loadPo(0, 0, 0, 0, 0, 0);

    loadWarehouseStack();
    // loadWarehouseLine();
    loadChalanNo(0);
    getDate();
    loadLineCompany();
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

  const loadLineCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setLineCompanyOption(res.data.res);
    });
  };

  const loadLineCapacity = (companyId) => {
    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      code: "",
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
          } else if (e.value == 164) {
            setSelectedLine({
              label: e.label,
              value: e.value,
              code: e.code,
              quantity: e.quantity,
              usedquantity: e.usedquantity,
              availablequantity: e.availablequantity,
            });
          }
        });
      });
  };

  const loadCompany = () => {
    instance
      .post(`WarehouseStockReceived/get_sending_company`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadChalanNo = (challanNo) => {
    instance
      .post(
        `Common/get_challanno_for_warehouse/${encodeURIComponent(challanNo)}`
      )
      .then((res) => setSetChallanNo(res.data.res));
  };

  const loadFloor = (companyid) => {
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
    debugger;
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
    debugger;
    return instance
      .post(
        `WarehouseStockReceived/get_warehouse_line/${encodeURIComponent(
          companyId
        )}`
      )
      .then((res) => {
        console.log(res.data.res);
        setWarehouseLine(res.data.res);
      });
  };

  const loadWarehouseStack = () => {
    return instance
      .post(`WarehouseStockReceived/get_warehouse_stack`)
      .then((res) => setWarehouseStack(res.data.res));
  };

  const handlePackingTypeChange = (e) => {
    setPackingType(e.target.value);
  };

  const getCartonlistForSending = () => {
    debugger;
    var param1 = selectedCompany.value;
    var param2 = selectedFloor.label;
    var param3 = selectedBuyer.value;
    var param4 = selectedSeason.value ? selectedSeason.value : "0";
    var param5 = selectedStyle.value ? selectedStyle.value : "0";
    var param6 = selectedPo.label ? selectedPo.label : 0;
    var param7 = selectedChalanNo.value ? selectedChalanNo.value : 0;
    var param8 = packingType;
    var param9 = selectedSeason.label ? selectedSeason.label : "0";
    var param10 = selectedStyle.label ? selectedStyle.label : "0";

    if (param1 && param2 && param3 && param8) {
      setData([]);
      instance
        .post(
          `WarehouseStockReceived/get_wh_stock_received_for_sending_packwise/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}/${encodeURIComponent(
            param5
          )}/${encodeURIComponent(param6)}/${encodeURIComponent(
            param7
          )}/${encodeURIComponent(param8)}/${encodeURIComponent(
            param9
          )}/${encodeURIComponent(param10)}`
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
              total =
                parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
              totalPcs = parseInt(totalPcs) + parseInt(e.PcsQty ? e.PcsQty : 0);
              totalCbm = parseFloat(totalCbm) + parseFloat(e.cbm ? e.cbm : 0);
            });

            setTotalBalance(parseInt(total));
            setPcsQty(parseInt(totalPcs));
            setTotalCbm(parseFloat(totalCbm).toFixed(3));
          }
        });
    } else {
      toast.error("Please Selected All Required Fields");
    }
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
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
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,

      editComponent: (rowData) => {
        return <input type="text" style={inputStyle} disabled />;
      },
    },
    // {
    //   title: "COMPANY",
    //   field: "Company",
    // },
    // {
    //   title: "FLOOR",
    //   field: "FloorName",
    // },
    // {
    //   title: "BUYER",
    //   field: "Buyer",
    // },

    {
      title: "POLY STATUS",
      field: "polystatus",
    },
    {
      title: "SEND CHALLAN NO",
      field: "SendChallanNo",
    },
    // {
    //   title: "scan code",
    //   field: "ScanCode",
    // },

    {
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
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
      title: "PCB",
      field: "PcsPerCarton",
    },
    {
      title: "TOTAL SEND CTN",
      field: "CartonQty",
    },
    {
      title: "TOTAL PCS QTY",
      field: "PcsQty",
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
      title: "AVAILABLE CARTON",
      field: "totalSendCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#F4C0C8",
          }}
        >
          {rowData.totalSendCartonQty}
        </div>
      ),
    },
    {
      title: "RECEIVED CARTON",
      field: "ReceivedQty",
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
    {
      title: "PER CBM",
      field: "PerCbm",
    },
    {
      title: "SEND DATE",
      field: "SendingDate",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.SendingDate}
        </div>
      ),
    },
    {
      title: "ENTRY BY",
      field: "entryBy",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.entryBy}
        </div>
      ),
    },
    {
      title: "TOTAL CBM",
      field: "cbm",
    },
    // {
    //   title: "WAREHOUSE LINE",
    //   field: "StoreLineId",
    //   render: (props, olddata) => {
    //     return (
    //       <Controller
    //         control={control}
    //         name="styleId"
    //         render={({ onChange, value, label, name, ref }) => (
    //           <Select
    //             classNamePrefix="select"
    //             cacheOptions
    //             defaultOptions
    //             styles={{
    //               menu: (provided) => ({
    //                 ...provided,
    //                 zIndex: 9999,
    //                 backgroundColor: "white",
    //                 color: "black",
    //               }),
    //             }}
    //             getOptionLabel={(e) => e.label}
    //             getOptionValue={(e) => e.value}
    //             options={warehouseLine ? warehouseLine : []}
    //             onChange={(val) =>
    //               onChange(
    //                 (val.value, val.label),
    //                 setSelectedWarehouseLine({
    //                   label: val.label,
    //                   value: val.value,
    //                 }),
    //                 (props.StoreLineId = val.label)
    //               )
    //             }
    //             value={{
    //               //  label: selectedWarehouseLine.label,
    //               //  value: selectedWarehouseLine.value,
    //               label: props.StoreLineId,
    //               value: selectedWarehouseLine.value,
    //             }}
    //             //isDisabled
    //           />
    //         )}
    //         rules={{ required: "Please Select" }}
    //       />
    //     );
    //   },
    // },
    {
      title: "FROM STACK",
      field: "StackName",
      render: (props, olddata) => {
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
  ];

  const postAllData = () => {
    setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.TakeCarton) > 0) {
        DetailArray.push({
          id: 0,
          receivedmasterid: 0,
          sendingcartonid: data.sendingId ? data.sendingId : 0,
          stickermasterid: data.StickerMasterId,
          stickerdetailsid: data.StickerDetailsId,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          assortmasterid: data.AssortMasterId,
          assortcartonid: data.AssorCartonId,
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
          receivedcartonqty: data.TakeCarton ? data.TakeCarton : 0,
          pcbid: data.PcbId,
          pcspercarton: data.PcsPerCarton,
          cbmid: data.CbmId,
          receivedback: 0,
          storelineid: selectedLine.label,
          // storelineid: data.StoreLineId,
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
          itemstatus: data.Status,
          scancode: data.ScanCode,
          shipoutpackingmasterid: data.ShipOutPackingMasterId,
          shipoutpackingdetailsid: data.ShipOutPackingDetailsId,
          polystatus: data.polystatus,
          stylename: data.Style,
          percbm: data.cbm,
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
    masterData.linecapacityid = parseInt(selectedLine.value);
    masterData.whlineid = parseInt(selectedLine.code);

    const master = { ...masterData, ...globalValue };

    if (
      receivedDate
      // && selectedLine.value && selectedCompany.value
    ) {
      if (data.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "WarehouseStockReceived/AddUpdateMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setTimeout(function () {
                resetForm1();
                //backToList();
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
      setIsSubmitDisabled(false);
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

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
    setPackingType("Solid");
  };

  const resetForm1 = (e) => {
    // setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    setSendDate("");
    setReceivedDate("");
    getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalBalance(0);
    setPcsQty(0);
    setTotalCbm(0);

    // setLineCompanyOption([]);
    // setSelectedCompany({
    //   label: "",
    //   value: "",
    // });

    setLineOption([]);
    setSelectedLine({
      label: "",
      value: "",
      quantity: "",
      usedquantity: "",
      availablequantity: "",
    });
  };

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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Packing Type:
                    </label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="radio"
                      value="Solid"
                      checked={packingType === "Solid"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Solid
                    </span>
                    <input
                      style={{ marginLeft: "14px", color: "blue" }}
                      type="radio"
                      value="Assort"
                      checked={packingType === "Assort"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Assort
                    </span>
                    <input
                      style={{ marginLeft: "14px", color: "blue" }}
                      type="radio"
                      value="AssortNonRatio"
                      checked={packingType === "AssortNonRatio"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Assort Non-Ratio
                    </span>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    {selectedChalanNo.value ? (
                      <label className="control-label">Company:</label>
                    ) : (
                      <label className="control-label required">Company:</label>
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
                            setData([]);
                            setDetailData([]);
                            setIsSubmitDisabled(true);
                            setTotalBalance(0);
                            setPcsQty(0);
                            setTotalCbm(0);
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
                            setData([]);
                            setDetailData([]);
                            setIsSubmitDisabled(true);
                            setTotalBalance(0);
                            setPcsQty(0);
                            setTotalCbm(0);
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });

                            handleChangeBuyer(e.value);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            setData([]);
                            setDetailData([]);
                            setIsSubmitDisabled(true);
                            setTotalBalance(0);
                            setPcsQty(0);
                            setTotalCbm(0);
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
                    <label className="col-md-4  control-label">Season :</label>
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
                              setData([]);
                              setDetailData([]);
                              setIsSubmitDisabled(true);
                              setTotalBalance(0);
                              setPcsQty(0);
                              setTotalCbm(0);
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              loadStyle(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                e.label,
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
                              setData([]),
                              setDetailData([]),
                              setIsSubmitDisabled(true),
                              setTotalBalance(0),
                              setPcsQty(0),
                              setTotalCbm(0),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              }),
                              loadPo(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                selectedSeason.label,
                                val.label,
                                0
                              )
                            )
                          }
                          onInputChange={(e, label) => {
                            if (value !== "") {
                              loadStyle(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                selectedSeason.label,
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
                              setSelectedPo({
                                label: val.label,
                                value: val.value,
                              }),
                              setData([]),
                              setDetailData([]),
                              setIsSubmitDisabled(true),
                              setTotalBalance(0),
                              setPcsQty(0),
                              setTotalCbm(0)
                            )
                          }
                          onInputChange={(e, label) => {
                            debugger;
                            if (value !== "") {
                              loadPo(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                selectedSeason.label,
                                selectedStyle.label,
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
            <div className="form-row">
              {data.length > 0 ? (
                <div
                  className="form-group col-md-12"
                  style={{
                    borderRadius: "4px",
                    // padding: "0px 3px 0px 3px",
                  }}
                >
                  <div
                    className="row bg-info"
                    style={{
                      borderRadius: "4px",
                      padding: "10px 3px 0px 3px",
                    }}
                  >
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-3 text-right">
                          <label className="control-label required">
                            Date:
                          </label>
                        </div>
                        <div className="col-lg-8">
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
                            disabled
                          />
                        </div>
                      </div>
                    </div>
                    {/* <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label className="control-label required">
                            Warehouse Company:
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
                                options={lineCompanyOption}
                                onChange={(e) => {
                                  onChange(e.label);
                                  setSelectedLineCompany({
                                    label: e.label,
                                    value: e.value,
                                  });
                                  loadLineCapacity(e.value);
                                }}
                                value={{
                                  value: selectedLineCompany.value,
                                  label: selectedLineCompany.label,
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
                          <label className="control-label required">
                            Line:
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
                                  setSelectedLine({
                                    label: e.label,
                                    value: e.value,
                                    code: e.code,
                                    quantity: e.quantity,
                                    usedquantity: e.usedquantity,
                                    availablequantity: e.availablequantity,
                                  });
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
                    </div> */}
                    {selectedLine.value && (
                      <div
                        className="form-group col-md-3"
                        style={{
                          backgroundColor: "#EDEDED",
                          borderRadius: "4px",
                          padding: "8px 0px 0px 10px",
                          color: "black",
                        }}
                      >
                        <div className="row">
                          <div className="col-lg-6 ">
                            <label className="control-label">
                              Capacity: {selectedLine.quantity}
                            </label>
                          </div>
                          <div className="col-lg-6 ">
                            <label className="control-label">
                              Used Capacity: {selectedLine.usedquantity}
                            </label>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-lg-12">
                            <label className="control-label">
                              Available Capacity:{" "}
                              {selectedLine.availablequantity}
                            </label>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="form-group col-md-9"></div>
              )}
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
                          fontSize: "11px",
                          overflow: "hidden",
                          textAlign: "center",
                          position: "sticky",
                          paddingTop: "3px",
                          paddingBottom: "3px",
                        },
                        cellStyle: {
                          backgroundColor: "white",
                          color: "black",
                          height: "15px",
                          padding: "1px",
                          textAlign: "center",
                        },
                        rowStyle: {
                          fontSize: "12px",
                          border: "none",
                          height: "10px",
                          padding: "1px",
                        },
                        width: "600px",
                        maxBodyHeight: "300px",
                        // minBodyHeight: "450px",
                        overflowY: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </Grid>
                </Grid>

                {data.length > 0 && (
                  <div
                    className="form-row pl-4"
                    style={{
                      backgroundColor: "#EDEDED",
                      borderRadius: "4px",
                      marginTop: "10px",
                      padding: "5px",
                    }}
                  >
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label className="control-label">Tot Ctn Qty:</label>
                        </div>
                        <div className="col-lg-7">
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
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label className="control-label">
                            Total PCS Qty:
                          </label>
                        </div>
                        <div className="col-lg-7">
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
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row">
                        <div className="col-lg-5 text-right">
                          <label className="control-label">Total CBM:</label>
                        </div>
                        <div className="col-lg-7">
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
                    <div className="form-group col-md-3">
                      <div className="form-row justify-content-end">
                        <div
                          className="pull-right"
                          style={{ marginRight: "1.5em" }}
                        >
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
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default WHStockReceivedListPackWise;
