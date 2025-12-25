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

function RealPoList() {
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

  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
  const [isPostDisabled, setIsPostDisabled] = useState(true);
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
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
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
  const [transferPoNo, setTransferPoNo] = useState("");
  const [totalBalance, setTotalBalance] = useState(0);
  const [addTotalPcsQty, setAddTotalPcsQty] = useState(0);

  const [totalPcsQty, setPcsQty] = useState(0);
  const [totalCbm, setTotalCbm] = useState(0);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [transferPoOption, setTransferPoOption] = useState([]);
  const [selectedTransferPo, setSelectedTransferPo] = useState({
    label: "",
    value: "",
  });
  const [findCompanyOption, setFindCompanyOption] = useState([]);
  const [selectedCompanyFind, setSelectedCompanyFind] = useState({
    label: "",
    value: "",
  });
  const [newData, setNewData] = useState([]);
  const [totalInvoiceQty, setTotalInvoiceQty] = useState(0);
  const [convertType, setConvertType] = useState("Normal");
  const [checkingValidation, setCheckValidated] = useState(0);
  const [poDetails, setPoDetails] = useState({
    buyDate: null,
    shipDate: null,
    setCode: "",
    itemNumber: "",
    protoNo: "",
    destinationPlace: "",
    deliveryPlace: "",
  });

  useEffect(() => {
    // const reloadCount = localStorage.getItem("RealPoList");
    // if (reloadCount < 1) {
    //   localStorage.setItem("RealPoList", String(reloadCount + 1));
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("RealPoList");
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

  const loadTransferPo = () => {
    debugger;
    var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonid = selectedSeason.value ? selectedSeason.value : 0;
    var styleid = selectedStyle.value ? selectedStyle.value : 0;
    var color = selectedColor.label ? selectedColor.label : 0;
    var size = selectedSize.label ? selectedSize.label : 0;

    return instance
      .post(
        `Challan/GetDropDownTransferPo/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(color)}/${
                  encodeURIComponent(size)}`
      )
      .then((res) => {
        setTransferPoOption(res.data.res);
      });
  };

  const loadBuydateShipdateByPo = (po) => {
    debugger;
    var buyerid = selectedBuyer.value ? selectedBuyer.value : 0;
    var seasonid = selectedSeason.value ? selectedSeason.value : 0;
    var styleid = selectedStyle.value ? selectedStyle.value : 0;
    var color = selectedColor.label ? selectedColor.label : 0;
    var size = selectedSize.label ? selectedSize.label : 0;
    var po = po;

    return instance
      .post(
        `Challan/Get_Buydate_Shipdate_By_Po/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(styleid)}/${
                encodeURIComponent(color)}/${
                  encodeURIComponent(size)}/${
                    encodeURIComponent(po)}`
      )
      .then((res) => {
        debugger;
        setPoDetails(JSON.parse(res.data.res)[0]);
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

  const AddItemToList = () => {
    debugger;
    let vCheckPo = 1;
    newData.map((e) => {
      if (e.TransferPo == selectedTransferPo.label) {
        vCheckPo = 1;
      } else {
        vCheckPo = 0;
      }
    });
    if (vCheckPo == 1) {
      setTotalBalance(0);
      setAddTotalPcsQty(0);

      var arrayCheck = false;
      var datalist = [];
      var finalData = [];
      var finalData2 = [...data];
      var vTotalQty = 0;
      var vtotalPcs = 0;
      var vtotalCbm = 0;

      finalData2.forEach((element) => {
        if (
          element.tableData.checked == true &&
          parseInt(element.TakeCarton) > 0
        ) {
          element.NewBuyDate = poDetails.buyDate ? poDetails.buyDate : "";
          element.NewShipDate = poDetails.shipDate ? poDetails.shipDate : "";
          element.NewSetCode = poDetails.setCode ? poDetails.setCode : "";
          element.NewProtoNo = poDetails.protoNo ? poDetails.protoNo : "";
          element.NewItemNumber = poDetails.itemNumber
            ? poDetails.itemNumber
            : "";
          element.NewDestinationPlace = poDetails.destinationPlace
            ? poDetails.destinationPlace
            : "";
          element.NewDeliveryPlace = poDetails.deliveryPlace
            ? poDetails.deliveryPlace
            : "";

          element.TransferPo = selectedTransferPo.label;
          debugger;
          newData.length > 0 &&
            newData.map((dt) => {
              if (
                dt.BuyerId === element.BuyerId &&
                dt.SeasonId === element.SeasonId &&
                dt.StyleId === element.StyleId &&
                dt.Po === element.Po &&
                dt.CbmId === element.CbmId &&
                dt.Color === element.Color &&
                dt.CompanyId === element.CompanyId &&
                dt.PerCtnPcs === element.PerCtnPcs &&
                dt.Size === element.Size &&
                dt.BuyDate === element.BuyDate &&
                dt.ShipDate === element.ShipDate &&
                dt.SetCode === element.SetCode &&
                dt.ProtoNo === element.ProtoNo &&
                dt.DestinationPlace === element.DestinationPlace &&
                dt.DeliveryPlace === element.DeliveryPlace &&
                dt.ItemNumber === element.ItemNumber &&
                dt.ItemStatus === element.ItemStatus &&
                dt.ShipOutPackingMasterId === element.ShipOutPackingMasterId &&
                dt.ShipOutPackingDetailsId === element.ShipOutPackingDetailsId
              ) {
                arrayCheck = true;
                // toast.error("This data is already added...");
              }
            });

          if (arrayCheck == true) {
            toast.error("This data is already added...");
          } else if (arrayCheck == false) {
            datalist.push(element);

            vTotalQty =
              parseInt(vTotalQty) +
              parseInt(element.TakeCarton ? element.TakeCarton : 0);

            vtotalPcs =
              parseInt(vtotalPcs) +
              parseInt(element.TakeCarton) *
                parseInt(element.PerCtnPcs ? element.PerCtnPcs : 0);

            vtotalCbm =
              parseFloat(vtotalCbm) +
              parseInt(element.TakeCarton ? element.TakeCarton : 0) *
                parseFloat(element.PerCbm ? element.PerCbm : 0);
          }
        } else {
          finalData.push(element);
        }
      });

      setTotalInvoiceQty(parseInt(totalInvoiceQty) + parseInt(vTotalQty));
      setPcsQty(parseInt(totalPcsQty ? totalPcsQty : 0) + parseInt(vtotalPcs));
      setTotalCbm(
        parseFloat(
          parseFloat(totalCbm ? totalCbm : 0) + parseFloat(vtotalCbm)
        ).toFixed(3)
      );

      setData((data) => [...finalData]);
      setNewData((newData) => [...datalist, ...newData]);
      setDetailData([]);
    } else {
      toast.error(`Added PO and Selected PO not matched`);
    }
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
      .then((res) => setStyleOption(res.data.res));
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
    var param3 = selectedStyle.value;
    var param4 = selectedColor.label;
    var param5 = selectedSize.label;
    var param6 = selectedCompanyFind.value;

    var param7 = selectedCompany.value;
    var param8 = selectedTransferPo.label;
    setData([]);

    if (
      param1 &&
      param2 &&
      param3 &&
      param4 &&
      param5 &&
      convertType &&
      param6 &&
      param7 &&
      param8
    ) {
      debugger;
      instance
        .post(
          `RealPoConvert/get_whreceived_transfer_po/${
            encodeURIComponent(param1)}/${
              encodeURIComponent(param2)}/${
                encodeURIComponent(param3)}/${
                  encodeURIComponent(param4)}/${
                    encodeURIComponent(param5)}/${
                      encodeURIComponent(convertType)}/${
                        encodeURIComponent(param6)}/${
                          encodeURIComponent(param8)}`
        )
        .then((res) => {
          var Result = res.data.res;
          var Result1 = JSON.parse(Result);

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setIsSubmitDisabled(false);
            setIsPostDisabled(false);
            setTotalBalance(0);
            setAddTotalPcsQty(0);
          }
        });
    } else {
      toast.error(`Please Enter All Details Required Fields!!!`);
    }
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    setIsPostDisabled(false);
    debugger;
    var total = 0;
    var totalPcs = 0;
    row.forEach((e) => {
      // if(){

      // }
      total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);
      totalPcs = parseInt(totalPcs) + parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
    });

    setTotalBalance(parseInt(total));
    setAddTotalPcsQty(parseInt(totalPcs));

    setDetailData([...row]);
  };

  const handleSelectChangeNew = (row) => {
    var total = 0;
    var vtotalPcs = 0;
    var vtotalCbm = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.TakeCarton ? e.TakeCarton : 0);

      vtotalPcs =
        parseInt(vtotalPcs) +
        parseInt(e.TakeCarton) * parseInt(e.PerCtnPcs ? e.PerCtnPcs : 0);
      vtotalCbm =
        parseFloat(vtotalCbm) +
        parseInt(e.TakeCarton) * parseFloat(e.PerCbm ? e.PerCbm : 0);
    });

    setTotalInvoiceQty(parseInt(total));
    setPcsQty(parseInt(vtotalPcs));
    setTotalCbm(parseFloat(vtotalCbm).toFixed(3));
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
      width: "5px",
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
      width: "5px",
    },
    {
      title: "Floor",
      field: "FloorName",
      width: "5px",
    },
    {
      title: "PO",
      field: "Po",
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
      title: "Take Pcs",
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
                setIsPostDisabled(false);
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
                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                      totalPcs =
                        parseInt(totalPcs) +
                        parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
                    }
                  });

                  setTotalBalance(parseInt(total));
                  setAddTotalPcsQty(parseInt(totalPcs));
                  //end summation
                } else {
                  setCheckValidated(0);
                  props.TakePcsQty = 0;
                  props.TakeCarton = 0;
                  props.cbm = 0;
                  setData((data) => [...data]);
                  //Summation
                  let total = 0;
                  let totalPcs = 0;
                  data.forEach((e) => {
                    if (e.tableData.checked) {
                      total =
                        parseInt(total) +
                        parseInt(e.TakeCarton ? e.TakeCarton : 0);
                      totalPcs =
                        parseInt(totalPcs) +
                        parseInt(e.TakePcsQty ? e.TakePcsQty : 0);
                    }
                  });

                  setTotalBalance(parseInt(total));
                  setAddTotalPcsQty(parseInt(totalPcs));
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
      title: "TAKE CTN",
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

  var columnsNew = [
    { title: "id", field: "id", hidden: true },
    // {
    //   title: "SL",
    //   field: "sl",
    //   render: (rowData) =>
    //     rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    // },
    {
      title: "Transfer Po",
      field: "TransferPo",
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
      width: "5px",
    },
    {
      title: "PO",
      field: "Po",
    },
    {
      title: "Size",
      field: "Size",
    },

    {
      title: "PCB",
      field: "PerCtnPcs",
    },
    {
      title: "TAKE CTN",
      field: "TakeCarton",
    },
    {
      title: "TAKE PCS",
      field: "PcsQty",
      render: (props, olddata) => {
        return (
          <label>
            {parseInt(props.TakeCarton) * parseInt(props.PerCtnPcs)}
          </label>
        );
      },
    },
    {
      title: "Take Cbm",
      field: "cbm",
    },
    {
      title: "MSU",
      field: "CbmName",
    },
    {
      title: "PER CBM",
      field: "PerCbm",
    },

    {
      title: "SHIP DATE",
      field: "NewShipDate",
    },
    {
      title: "BUY DATE",
      field: "NewBuyDate",
    },
    {
      title: "DESTINATION PLACE",
      field: "NewDestinationPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "NewItemNumber",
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
      field: "NewProtoNo",
    },
    {
      title: "SET CODE",
      field: "NewSetCode",
    },
    {
      title: "DELIVERY PLACE",
      field: "NewDeliveryPlace",
    },
  ];

  const postAllData = () => {
    let vCheckPo = 1;
    newData.map((e) => {
      if (e.TransferPo == selectedTransferPo.label) {
        vCheckPo = 1;
      } else {
        vCheckPo = 0;
      }
    });

    if (vCheckPo == 1) {
      if (convertType == "Normal") {
        var totalSendCartonQty = 0;
        var masterData = {};

        if (
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedStyle.value &&
          selectedColor.label &&
          selectedSize.label &&
          // transferPoNo != 0 &&
          // transferPoNo != "" &&
          selectedTransferPo.label !== 0 &&
          selectedTransferPo.label !== "" &&
          selectedCompany.label
        ) {
          if (newData.length > 0) {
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
                "RealPoConvert/AddUpdateRealPoConvertMaster",
                JSON.stringify(master)
              )
              .then((res) => {
                debugger;
                var masterId = res.data.res;
                if (parseInt(masterId) > 0) {
                  newData.forEach((ele) => {
                    instance
                      .post(
                        "RealPoConvert/AddUpdateRealPoConvertDetails",
                        JSON.stringify({
                          id: 0,
                          receivedmasterid: masterId,
                          transfercompanyid: selectedCompany.value,
                          companyid: ele.CompanyId,
                          buyerid: selectedBuyer.value,
                          seasonid: selectedSeason.value,
                          styleid: selectedStyle.value,
                          pono: ele.Po,
                          // transferpono: transferPoNo,
                          transferpono: selectedTransferPo.label
                            ? selectedTransferPo.label
                            : "",
                          color: selectedColor.label,
                          size: ele.Size,
                          receivedcartonqty: ele.TakeCarton,
                          pcbid: ele.PcbId,
                          pcspercarton: ele.PerCtnPcs,
                          cbmid: ele.CbmId,
                          shipdate: ele.ShipDate ? ele.ShipDate : null,
                          buydate: ele.BuyDate ? ele.BuyDate : null,
                          protono: ele.ProtoNo,
                          setcode: ele.SetCode,
                          destinationplace: ele.DestinationPlace,
                          deliveryplace: ele.DeliveryPlace,
                          itemnumber: ele.ItemNumber,
                          percartonweight: ele.PerCartonWeight
                            ? ele.PerCartonWeight.toString()
                            : "0",

                          newbuydate: ele.NewBuyDate ? ele.NewBuyDate : null,
                          newshipdate: ele.NewShipDate ? ele.NewShipDate : null,
                          newsetcode: ele.NewSetCode,
                          newprotono: ele.NewProtoNo,
                          newitemnumber: ele.NewItemNumber,
                          newdestinationplace: ele.NewDestinationPlace,
                          newdeliveryplace: ele.NewDeliveryPlace,
                          packingmasterid: ele.ShipOutPackingMasterId,
                          packingdetailsid: ele.ShipOutPackingDetailsId,
                          itemstatus: ele.ItemStatus,
                          floorname: ele.FloorName,

                          comments: "",
                          active: 0,
                          ssogno: 0,
                          userid: globalValue.userid,
                          adloginid: globalValue.adloginid,
                        })
                      )
                      .then((res) => {});
                  });

                  toast.success(`Successfully Saved`);

                  setTimeout(function () {
                    setSelectedCompany({ label: "", value: "" });
                    setSelectedSize({ label: "", value: "" });
                    setTransferPoNo(0);
                    setTotalBalance(0);
                    setAddTotalPcsQty(0);
                    setTotalInvoiceQty(0);
                    setPcsQty(0);
                    setTotalCbm(0);
                    setData([]);
                    setNewData([]);
                    setDetailData([]);
                    setPoDetails({
                      buyDate: null,
                      shipDate: null,
                      setCode: "",
                      itemNumber: "",
                      protoNo: "",
                      destinationPlace: "",
                      deliveryPlace: "",
                    });
                    setTransferPoOption([]);
                    setSelectedTransferPo({
                      label: "",
                      value: "",
                    });
                    // resetForm();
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
          selectedBuyer.value &&
          selectedSeason.value &&
          selectedStyle.value &&
          selectedColor.label &&
          selectedSize.label &&
          // transferPoNo &&
          selectedTransferPo.label &&
          selectedCompany.value
        ) {
          if (newData.length > 0) {
            newData.forEach((data) => {
              instance
                .post(
                  "RealPoConvert/AddUpdateOpeningStockRealPoConvertMaster",
                  JSON.stringify({
                    id: 0,
                    companyId: selectedCompany.value,
                    buyerid: selectedBuyer.value,
                    seasonid: selectedSeason.value,
                    style: selectedStyle.label,
                    color: selectedColor.label,
                    po: selectedTransferPo.label,
                    // po: transferPoNo,
                    // transfercompany: selectedCompany.value,
                    // transferpono: transferPoNo,
                    active: 1,
                    userid: globalValue.userid,
                    adloginid: globalValue.adloginid,
                  })
                )
                .then((res) => {
                  var OpeningStockMasterId = res.data.res;

                  instance
                    .post(
                      "RealPoConvert/AddUpdateOpeningStockRealPoConvertDetails",
                      JSON.stringify({
                        id: 0,
                        openingstockmasterid: parseInt(OpeningStockMasterId),
                        size: data.Size,
                        totalcarton: data.TakeCarton,
                        pcspercarton: data.PerCtnPcs,
                        totalpcsqty: data.PcsQty,
                        cbmid: data.CbmId,
                        //totalcbm: 0,
                        shipdate: data.ShipDate ? data.ShipDate : null,
                        buydate: data.BuyDate ? data.BuyDate : null,
                        setcode: data.SetCode,
                        destinationplace: data.DestinationPlace,
                        protono: data.ProtoNo,
                        itemnumber: data.ItemNumber,
                        active: 1,
                        previousmasterid: data.MasterId,
                        transfercompany: selectedCompany.value,
                        transferpono: selectedTransferPo.label,
                        pono: data.Po,
                        companyid: data.CompanyId,

                        newbuydate: data.NewBuyDate ? data.NewBuyDate : null,
                        newshipdate: data.NewShipDate ? data.NewShipDate : null,
                        newsetcode: data.NewSetCode,
                        newprotono: data.NewProtoNo,
                        newitemnumber: data.NewItemNumber,
                        newdestinationplace: data.NewDestinationPlace,
                        newdeliveryplace: data.NewDeliveryPlace,

                        packingmasterid: data.ShipOutPackingMasterId,
                        packingdetailsid: data.ShipOutPackingDetailsId,
                        itemstatus: data.ItemStatus,

                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {});
                });
            });

            toast.success(`Successfully Saved`);

            setTimeout(function () {
              // resetForm();
              setSelectedCompany({ label: "", value: "" });
              setSelectedSize({ label: "", value: "" });
              setTransferPoNo(0);
              setTotalBalance(0);
              setAddTotalPcsQty(0);
              setTotalInvoiceQty(0);
              setPcsQty(0);
              setTotalCbm(0);
              setData([]);
              setNewData([]);
              setDetailData([]);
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
      toast.error(`Added PO and Selected PO not matched`);
    }
  };

  const resetForm = (e) => {
    setSelectedCompany({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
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
    setAddTotalPcsQty(0);
    setTotalInvoiceQty(0);
    setPcsQty(0);
    setTotalCbm(0);
    setData([]);
    setNewData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setIsPostDisabled(true);
    setPoDetails({
      buyDate: null,
      shipDate: null,
      setCode: "",
      itemNumber: "",
      protoNo: "",
      destinationPlace: "",
      deliveryPlace: "",
    });
    setTransferPoOption([]);
    setSelectedTransferPo({
      label: "",
      value: "",
    });
  };

  const handleConvertTypeChange = (e) => {
    setTotalBalance(0);
    setAddTotalPcsQty(0);
    setData([]);
    setDetailData([]);
    setConvertType(e.target.value);
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  const getDisable = (status) => {
    if (
      globalValue.userid == "99"
      // || globalValue.userid == "141"
    ) {
      return false;
    } else {
      if (status == "Normal - Real Po" || status == "Opening Stock - Real Po") {
        return true;
      } else {
        return false;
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
                            setAddTotalPcsQty(0);
                            setIsSubmitDisabled(false);
                            setIsPostDisabled(false);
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
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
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
                              setAddTotalPcsQty(0);
                              setIsSubmitDisabled(false);
                              setIsPostDisabled(false);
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
                              setSelectedColor({ label: "", value: "" }),
                              setColorOption([]),
                              setSelectedSize({ label: "", value: "" }),
                              setSizeOption([]),
                              setTransferPoNo(""),
                              setTotalBalance(0),
                              setAddTotalPcsQty(0),
                              setIsSubmitDisabled(false),
                              setIsPostDisabled(false),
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
                    <label className="control-label required">Color:</label>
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
                              setAddTotalPcsQty(0),
                              setIsSubmitDisabled(false),
                              setIsPostDisabled(false),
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
                    <label className="control-label required">Size:</label>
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
                              // setTransferPoNo(""),
                              setSelectedCompany({ label: "", value: "" }),
                              setTransferPoOption([]),
                              setSelectedTransferPo({ label: "", value: "" }),

                              setTotalBalance(0),
                              setAddTotalPcsQty(0),
                              setIsSubmitDisabled(false),
                              setIsPostDisabled(false),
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

              <div className="form-group col-md-3">
                <div className="form-row justify-content-end">
                  <div className="pull-right">
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      style={{
                        borderRadius: "4px",
                        // padding: "0.84rem 3.14rem"
                      }}
                      type="button"
                      onClick={getCartonlistForSending}
                    >
                      <i className="fa fa-search"></i>Find
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={resetForm}
                      style={{
                        borderRadius: "4px",
                        // padding: "0.84rem 3.14rem"
                      }}
                    >
                      <i className="fa fa-repeat "> </i> Reset
                    </button>
                    <button
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      data-toggle="tooltip"
                      data-placement="Back"
                      // title="Close"
                      style={{
                        borderRadius: "4px",
                        // padding: "0.84rem 3.14rem"
                      }}
                    >
                      <i className="fa fa-arrow-left"> </i> Back
                    </button>
                  </div>
                </div>
              </div>

              {/* { newData.length>0 && ( */}
              <div className="form-row col-md-12 bg-info pt-3 ml-1">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label
                        className="control-label required"
                        style={{
                          // fontSize: "13px",
                          fontWeight: "bold",
                        }}
                      >
                        Trans Company:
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
                            options={companyOption}
                            onChange={(e) => {
                              debugger;
                              setTransferPoOption([]);
                              setSelectedTransferPo({ label: "", value: "" });
                              setPoDetails({
                                buyDate: null,
                                shipDate: null,
                                setCode: "",
                                itemNumber: "",
                                protoNo: "",
                                destinationPlace: "",
                                deliveryPlace: "",
                              });
                              loadTransferPo();
                              onChange(e.label);
                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                              setIsSubmitDisabled(false);
                              setIsPostDisabled(false);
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
                      <label
                        className="control-label required"
                        style={{
                          // fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        Transfer Po No:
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
                            options={transferPoOption}
                            onChange={(e) => {
                              onChange(e.label, e.value);
                              setSelectedTransferPo({
                                label: e.label,
                                value: e.value,
                              });
                              loadBuydateShipdateByPo(e.label);
                              setIsSubmitDisabled(false);
                              setIsPostDisabled(false);
                              setData([]);
                            }}
                            value={{
                              value: selectedTransferPo.value,
                              label: selectedTransferPo.label,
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
                    <div className="col-lg-6 text-right">
                      <label
                        className="control-label"
                        style={{
                          // fontSize: "14px",
                          fontWeight: "bold",
                          color: "blue",
                        }}
                      >
                        Add To Total PCS:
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
                        value={addTotalPcsQty}
                        ref={register({ required: true })}
                        // onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-6 text-right">
                      <label
                        className="control-label"
                        style={{
                          // fontSize: "14px",
                          fontWeight: "bold",
                          color: "blue",
                        }}
                      >
                        Add To Total Carton Qty:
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
                        // onChange={(e) => {}}
                      />
                    </div>
                  </div>
                </div>
              </div>
              {poDetails.shipDate && (
                <div className="form-row col-md-12 pt-3 bg-warning ml-1">
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label ">
                          <span className="text-war"> Buy Date :</span>{" "}
                          {poDetails?.buyDate}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label">
                          Ship Date: {poDetails?.shipDate}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-1">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label">
                          Set Code: {poDetails?.setCode}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-1">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label">
                          Proto No: {poDetails?.protoNo}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label">
                          Item Number: {poDetails?.itemNumber}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-11 text-right">
                        <label className="control-label">
                          Destination Place: {poDetails?.destinationPlace}
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="form-group col-md-2">
                    <div className="row">
                      <div className="col-lg-11">
                        <label className="control-label">
                          Delivery Place: {poDetails?.deliveryPlace}
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* )} */}
            </div>
            <div className="form-row"></div>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <div>
          {detailData.length > 0 && (
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{
                      borderRadius: "4px",
                      // padding: "0.84rem 3.14rem"
                    }}
                    className="btn btn-primary"
                    onClick={(e) => {
                      // setIsSubmitDisabled(true);
                      AddItemToList();
                    }}
                    // disabled={isSubmitDisabled}
                  >
                    {" "}
                    <i className="fa fa-plus-circle"></i>
                    Add To List
                  </button>
                </div>
              </div>
            </div>
          )}

          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="ADD TO LIST DETAILS"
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
                    disabled: getDisable(rowData.PoConvertStatus),
                  }),

                  // selectionProps: (rowData) => ({
                  //   disabled:
                  //     rowData.PoConvertStatus == "Normal - Real Po" ||
                  //     rowData.PoConvertStatus == "Opening Stock - Real Po",
                  // }),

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
        </div>
      )}

      {newData.length > 0 && (
        <div>
          <br></br>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                title="TO LIST"
                onSelectionChange={handleSelectChangeNew}
                columns={columnsNew}
                data={newData}
                icons={tableIcons}
                style={{
                  // whiteSpace: "pre",
                  overflowY: "auto",
                  textOverflow: "ellipsis",
                }}
                options={{
                  selection: false,
                  showTitle: false,
                  toolbar: false,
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
                    paddingTop: "4px",
                    paddingBottom: "4px",
                    textTransform: "uppercase",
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
          <div className="form-row bg-info pt-3">
            <div className="form-group col-md-9">
              <div className="row">
                <div className="col-lg-2 text-right">
                  <label className="control-label">
                    Total Transfer Carton:
                  </label>
                </div>
                <div className="col-lg-2">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="totalIssueQty"
                    min="0"
                    step="0.01"
                    value={totalInvoiceQty}
                    ref={register({ required: true })}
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
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              {/* <div className="form-row justify-content-end"> */}
              <div className="pull-right" style={{ marginRight: "1.5em" }}>
                <button
                  style={{
                    borderRadius: "4px",
                    // padding: "0.84rem 3.14rem"
                  }}
                  className="btn btn-primary"
                  onClick={(e) => {
                    setIsPostDisabled(true);
                    postAllData();
                  }}
                  disabled={isPostDisabled}
                >
                  {" "}
                  <i className="fa fa-floppy-o "></i>
                  Convert To Real Po
                </button>
              </div>
              {/* </div> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default RealPoList;
