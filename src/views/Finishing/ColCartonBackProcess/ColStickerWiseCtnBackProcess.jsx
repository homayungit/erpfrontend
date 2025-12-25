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
import LoaderBar from "src/reusable/LoaderBar";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import jwt_decode from "jwt-decode";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { forEach, round } from "lodash";
import { Button, Modal } from "react-bootstrap";

function StickerWiseCtnBackProcess() {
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
    fontSize: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "blue",
    backgroundColor: "#55d973",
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

  const backToList = () => {
    history.goBack();
    reset();
  };

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var username = decoded.fullname;
  var userId = decoded.userid;
  const globalValue = useContext(GlobalValue);
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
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
  const [isShow, setTIsShow] = useState(true);
  const [poWiseDeleteType, setPoWiseDeleteType] = useState("AllDeleteNo");
  const [packingType, setPackingType] = useState("Solid");

  const [TotalQty, setTotalQty] = useState(0);
  const [TotalPcsQty, setTotalPcsQty] = useState(0);
  const [TotalCbm, setTotalCbm] = useState(0);
  const [packingDate, setPackingDate] = useState(null);
  const [availableBackCtn, setAvailableBackCtn] = useState(null);

  useEffect(() => {
    loadCompany();
  }, []);

  const loadCompany = () => {
    instance
      .post(
        `SendFinishGoods/get_finishing_company/${encodeURIComponent(userId)}`
      )
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_floor/${encodeURIComponent(companyid)}`
      )
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = (floor) => {
    var company = selectedCompany.value;
    return instance
      .post(
        `SendFinishGoods/get_finishing_buyer/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}`
      )
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (company, floor, value) => {
    instance
      .post(
        `SendFinishGoods/get_finishing_season/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };

  const loadStyle = (company, floor, buyerId, seasonId, styleName) => {
    var param1 = buyerId;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleName ? styleName : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_style/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadPo = (company, floor, buyerId, seasonId, styleId, po) => {
    var param1 = buyerId;
    var param2 = seasonId ? seasonId : 0;
    var param3 = styleId ? styleId : 0;
    var param4 = po ? po : 0;

    instance
      .post(
        `SendFinishGoods/get_finishing_po/${encodeURIComponent(
          company
        )}/${encodeURIComponent(floor)}/${encodeURIComponent(
          param1
        )}/${encodeURIComponent(param2)}/${encodeURIComponent(
          param3
        )}/${encodeURIComponent(param4)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const getCartonlistForSending = () => {
    var companyId = selectedCompany.value;
    var floor = selectedFloor.label;
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value ? selectedSeason.value : 0;
    var param3 = selectedStyle.value ? selectedStyle.value : 0;
    var param4 = selectedPo.label ? selectedPo.label : 0;
    var param5 = packingType;
    var param6 = packingDate ? packingDate : 0;

    if (companyId && floor && param1 && param2 && param3 && param4 && param5) {
      setTIsShow(false);

      setData([]);
      instance
        .post(
          `SendFinishGoods/get_back_process_carton_list/${encodeURIComponent(
            companyId
          )}/${encodeURIComponent(floor)}/${encodeURIComponent(
            param1
          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
            param3
          )}/${encodeURIComponent(param4)}/${encodeURIComponent(
            param5
          )}/${encodeURIComponent(param6)}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setPoWiseDeleteType("AllDeleteNo");
            setIsSubmitDisabled(false);
            setTotalQty(0);
            setTotalPcsQty(0);
            setTotalCbm(0);

            let vAvailableBackCtn = 0;
            JSON.parse(Result).map((e) => {
              vAvailableBackCtn =
                parseInt(vAvailableBackCtn) +
                parseInt(e.AvailableBackCartonQty);
            });

            setAvailableBackCtn(parseInt(vAvailableBackCtn));
          }
          setTIsShow(true);
        });
    } else {
      toast.error("Please Selected All Required Fields");
    }
  };

  const handlePoWiseDeleteTypeChange = (e) => {
    setPoWiseDeleteType(e.target.value);
  };

  const handlePackingTypeChange = (e) => {
    setPackingType(e.target.value);
    setData([]);
    setDetailData([]);
    setTotalQty(0);
    setTotalPcsQty(0);
    setTotalCbm(0);
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    let vTotalQty = 0;
    let vTotalPcsQty = 0;
    let vTotalCbm = 0;

    data.forEach((e) => {
      if (e.tableData.checked == true) {
        vTotalQty =
          parseInt(vTotalQty) + parseInt(e.BackCarton ? e.BackCarton : 0);
        vTotalPcsQty =
          parseInt(vTotalPcsQty) +
          parseInt(e.BackCarton ? e.BackCarton : 0) *
            parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
        vTotalCbm =
          parseFloat(vTotalCbm) +
          parseInt(e.BackCarton ? e.BackCarton : 0) *
            parseFloat(e.PerCbm ? e.PerCbm : 0);
      }
    });

    setTotalQty(vTotalQty);
    setTotalPcsQty(vTotalPcsQty);
    setTotalCbm(parseFloat(vTotalCbm).toFixed(3));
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
    {
      title: "PACK DATE",
      field: "PackingDate",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.PackingDate}
        </div>
      ),
    },
    {
      title: "Season",
      field: "Season",
      hidden: packingType === "AssortNonRatio" ? false : true,
    },
    {
      title: "Style",
      field: "Style",
      hidden: packingType === "AssortNonRatio" ? false : true,
    },
    {
      title: "po",
      field: "PoNo",
      hidden: packingType === "AssortNonRatio" ? false : true,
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
      title: "pcb",
      field: "PcsPerCarton",
    },
    {
      title: `${packingType} Ctn`,
      field: "TotalCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalCartonQty}
        </div>
      ),
    },
    {
      title: "Tot Pcs",
      field: "TotalPcsQty",
    },
    {
      title: "back CARTON",
      field: "BackCarton",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.BackCarton ? props.BackCarton : ""}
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
              debugger;
              if (parseInt(value) > parseInt(props.AvailableBackCartonQty)) {
                props.BackCarton = "";
                e.target.value = "";
                props.SendBackCartonQty = 0;
                props.ReceivedBackCartonQty = 0;
                setData((data) => [...data]);

                //Calculation total carton
                let vTotalQty = 0;
                let vTotalPcsQty = 0;
                let vTotalCbm = 0;

                data.forEach((e) => {
                  if (e.tableData.checked == true) {
                    vTotalQty =
                      parseInt(vTotalQty) +
                      parseInt(e.BackCarton ? e.BackCarton : 0);
                    vTotalPcsQty =
                      parseInt(vTotalPcsQty) +
                      parseInt(e.BackCarton ? e.BackCarton : 0) *
                        parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
                    vTotalCbm =
                      parseFloat(vTotalCbm) +
                      parseInt(e.BackCarton ? e.BackCarton : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTotalQty(vTotalQty);
                setTotalPcsQty(vTotalPcsQty);
                setTotalCbm(parseFloat(vTotalCbm).toFixed(3));

                toast.error(
                  "Back Carton quantity cannot be more than packing quantity"
                );
              } else {
                props.BackCarton = parseInt(value);

                //Send Back Carton Calculation
                if (
                  parseInt(props.TotalSendCartonQty) -
                    (parseInt(props.TotalChallanCartonQty) +
                      parseInt(props.RealPoConvertCartonQty)) >=
                  parseInt(value)
                ) {
                  props.SendBackCartonQty = parseInt(value);
                } else {
                  props.SendBackCartonQty =
                    parseInt(props.TotalSendCartonQty) -
                    (parseInt(props.TotalChallanCartonQty) +
                      parseInt(props.RealPoConvertCartonQty));
                }

                //Received Back Carton Calculation
                if (
                  parseInt(props.TotalReceivedCartonQty) -
                    (parseInt(props.TotalChallanCartonQty) +
                      parseInt(props.RealPoConvertCartonQty)) >=
                  parseInt(value)
                ) {
                  props.ReceivedBackCartonQty = parseInt(value);
                } else {
                  props.ReceivedBackCartonQty =
                    parseInt(props.TotalReceivedCartonQty) -
                    (parseInt(props.TotalChallanCartonQty) +
                      parseInt(props.RealPoConvertCartonQty));
                }

                setData((data) => [...data]);

                //Calculation total carton
                let vTotalQty = 0;
                let vTotalPcsQty = 0;
                let vTotalCbm = 0;

                data.forEach((e) => {
                  if (e.tableData.checked == true) {
                    vTotalQty =
                      parseInt(vTotalQty) +
                      parseInt(e.BackCarton ? e.BackCarton : 0);
                    vTotalPcsQty =
                      parseInt(vTotalPcsQty) +
                      parseInt(e.BackCarton ? e.BackCarton : 0) *
                        parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
                    vTotalCbm =
                      parseFloat(vTotalCbm) +
                      parseInt(e.BackCarton ? e.BackCarton : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTotalQty(vTotalQty);
                setTotalPcsQty(vTotalPcsQty);
                setTotalCbm(parseFloat(vTotalCbm).toFixed(3));
              }
            }}
          />
        );
      },
    },
    {
      title: "Available Back Ctn",
      field: "AvailableBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "rgb(237 161 239)",
          }}
        >
          {rowData.AvailableBackCartonQty ? rowData.AvailableBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Send Back Ctn",
      field: "SendBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#55D973",
          }}
        >
          {rowData.SendBackCartonQty ? rowData.SendBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Received Back Ctn",
      field: "ReceivedBackCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "blue",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#55D973",
          }}
        >
          {rowData.ReceivedBackCartonQty ? rowData.ReceivedBackCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Send Ctn",
      field: "TotalSendCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalSendCartonQty ? rowData.TotalSendCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Received Ctn",
      field: "TotalReceivedCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalReceivedCartonQty ? rowData.TotalReceivedCartonQty : ""}
        </div>
      ),
    },
    {
      title: "convert Ctn",
      field: "RealPoConvertCartonQty",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.RealPoConvertCartonQty ? rowData.RealPoConvertCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Challan Ctn",
      field: "TotalChallanCartonQty",
      width: "150px",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#A6C7D8",
          }}
        >
          {rowData.TotalChallanCartonQty ? rowData.TotalChallanCartonQty : ""}
        </div>
      ),
    },
    {
      title: "Per Cbm",
      field: "PerCbm",
    },
    {
      title: "Total Cbm",
      field: "TotalCbm",
    },
    {
      title: "msu",
      field: "CbmName",
    },
    {
      title: "Per Ctn Weight",
      field: "PerCartonWeight",
    },
    {
      title: "ENTRY ID",
      field: "CombineId",
    },
    {
      title: "entry By",
      field: "entryBy",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.entryBy}
        </div>
      ),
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
      title: "DESTINATION",
      field: "DestinationPlace",
    },
    // {
    //   title: "DeliveryPlace",
    //   field: "DeliveryPlace",
    // },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const handleRowDelete = (deleteData, resolve) => {
    var DetailArray = [];

    var masterData = {};
    masterData.id = 0;
    masterData.packingtype = packingType;
    masterData.packingdate = packingDate ? packingDate : "0";
    masterData.companyid = selectedCompany.value;
    masterData.floorname = selectedFloor.label;
    masterData.buyerid = selectedBuyer.value;
    masterData.buyername = selectedBuyer.label;
    masterData.seasonid = selectedSeason.value;
    masterData.seasonname = selectedSeason.label;
    masterData.styleid = selectedStyle.value;
    masterData.stylename = selectedStyle.label;
    masterData.pono = selectedPo.label;
    masterData.powisedeletestatus = poWiseDeleteType;
    masterData.rowdelpackingmasterid = deleteData.PackingMasterId
      ? deleteData.PackingMasterId
      : 0;
    masterData.rowdelpackingdetailsid = deleteData.PackingDetailsId
      ? deleteData.PackingDetailsId
      : 0;
    masterData.rowdelassortmasterid = deleteData.AssortMasterId
      ? deleteData.AssortMasterId
      : 0;
    masterData.rowdelassortdetailsid = deleteData.AssortDetailsId
      ? deleteData.AssortDetailsId
      : 0;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };
    if (
      selectedCompany.value &&
      selectedFloor.label &&
      selectedBuyer.label &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label
    ) {
      instance
        .post(
          "SendFinishGoods/RowDeleteCartonBackProcess",
          JSON.stringify(master)
        )
        .then((res) => {
          debugger;
          var vMasterId = parseInt(res.data.res);
          if (parseInt(vMasterId) == 3) {
            data.splice(deleteData.tableData.id, 1);
            setData((data) => [...data]);
            toast.dark(`Row Deleted Successfully`);
          } else {
            setIsSubmitDisabled(false);
            toast.error(`Data not Deleted`);
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];

    if (poWiseDeleteType == "AllDeleteNo") {
      detailData.forEach((data) => {
        if (data.tableData.checked && parseInt(data.BackCarton) > 0) {
          DetailArray.push({
            packingmasterid: data.PackingMasterId,
            packingdetailsid: data.PackingDetailsId,
            assortmasterid: data.AssortMasterId,
            assortdetailsid: data.AssortDetailsId,
            companyid: data.CompanyId,
            floorname: data.FloorName,
            buyerid: data.BuyerId,
            styleid: data.StyleId.toString(),
            seasonid: data.SeasonId.toString(),
            pono: data.PoNo,
            colorid: data.ColorId,
            sizeid: data.SizeId,
            backcarton: data.BackCarton,
            receivedbackcartonqty: data.ReceivedBackCartonQty
              ? data.ReceivedBackCartonQty
              : 0,
            sendbackcartonqty: data.SendBackCartonQty
              ? data.SendBackCartonQty
              : 0,
            percartonweight: data.PerCartonWeight
              ? data.PerCartonWeight.toString()
              : "0",
            pcbid: data.PcbId,
            cbmid: data.CbmId,
            shipdate: data.ShipDate ? data.ShipDate : null,
            buydate: data.BuyDate ? data.BuyDate : null,
            protono: data.ProtoNo,
            setcode: data.SetCode,
            destinationplace: data.DestinationPlace,
            deliveryplace: data.DeliveryPlace,
            itemnumber: data.ItemNumber,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    } else {
      detailData.forEach((data) => {
        if (data.tableData.checked) {
          DetailArray.push({
            packingmasterid: data.PackingMasterId ? data.PackingMasterId : 0,
            packingdetailsid: data.PackingDetailsId ? data.PackingDetailsId : 0,
            assortmasterid: data.AssortMasterId ? data.AssortMasterId : 0,
            assortdetailsid: data.AssortDetailsId ? data.AssortDetailsId : 0,
            companyid: data.CompanyId,
            floorname: data.FloorName,
            buyerid: data.BuyerId,
            styleid: data.StyleId.toString(),
            seasonid: data.SeasonId.toString(),
            pono: data.PoNo,
            colorid: data.ColorId,
            sizeid: data.SizeId,
            backcarton: data.BackCarton,
            receivedbackcartonqty: data.ReceivedBackCartonQty
              ? data.ReceivedBackCartonQty
              : 0,
            sendbackcartonqty: data.SendBackCartonQty
              ? data.SendBackCartonQty
              : 0,
            percartonweight: data.PerCartonWeight
              ? data.PerCartonWeight.toString()
              : "0",
            pcbid: data.PcbId,
            cbmid: data.CbmId,
            shipdate: data.ShipDate ? data.ShipDate : null,
            buydate: data.BuyDate ? data.BuyDate : null,
            protono: data.ProtoNo,
            setcode: data.SetCode,
            destinationplace: data.DestinationPlace,
            deliveryplace: data.DeliveryPlace,
            itemnumber: data.ItemNumber,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          });
        }
      });
    }

    var masterData = {};
    masterData.id = 0;
    masterData.packingtype = packingType;
    masterData.packingdate = packingDate ? packingDate : "0";
    masterData.companyid = selectedCompany.value;
    masterData.floorname = selectedFloor.label;
    masterData.buyerid = selectedBuyer.value;
    masterData.buyername = selectedBuyer.label;
    masterData.seasonid = selectedSeason.value;
    masterData.seasonname = selectedSeason.label;
    masterData.styleid = selectedStyle.value;
    masterData.stylename = selectedStyle.label;
    masterData.pono = selectedPo.label;
    masterData.powisedeletestatus = poWiseDeleteType;
    masterData.rowdelpackingmasterid = 0;
    masterData.rowdelpackingdetailsid = 0;
    masterData.rowdelassortmasterid = 0;
    masterData.rowdelassortdetailsid = 0;
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    if (
      selectedCompany.value &&
      selectedFloor.label &&
      selectedBuyer.label &&
      selectedSeason.value &&
      selectedStyle.value &&
      selectedPo.label
    ) {
      if (DetailArray.length > 0) {
        instance
          .post(
            "SendFinishGoods/AddUpdateCartonBackProcess",
            JSON.stringify(master)
          )
          .then((res) => {
            debugger;
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) == 1) {
              resetForm1();
              toast.warning(`Po Wise Deleted Successfully`);
            } else if (parseInt(vMasterId) == 2) {
              resetForm1();
              toast.success(`Updated Successfully`);
            } else if (parseInt(vMasterId) == 3) {
              toast.dark(`Row Deleted Successfully`);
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

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedCompany({ label: "", value: "" });
    setSelectedFloor({ label: "", value: "" });
    setFloorOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    setPoOption([]);
    setSelectedPo({ label: "", value: "" });
    loadBuyer(0);
    setData([]);
    setDetailData([]);
    setTotalQty(0);
    setTotalPcsQty(0);
    setTotalCbm(0);
    setPoWiseDeleteType("AllDeleteNo");
    setPackingType("Solid");
    setPackingDate("");
    setIsSubmitDisabled(true);
  };

  const resetForm1 = (e) => {
    setData([]);
    setDetailData([]);
    setPoWiseDeleteType("AllDeleteNo");
    setTotalQty(0);
    setTotalPcsQty(0);
    setTotalCbm(0);
    setSelectedPo({ label: "", value: "" });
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
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="Assort"
                      checked={packingType === "Assort"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "blue", fontWeight: "bold" }}>
                      Assort
                    </span>
                    <input
                      style={{ marginLeft: "8px", color: "blue" }}
                      type="radio"
                      value="AssortNonRatio"
                      checked={packingType === "AssortNonRatio"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "green", fontWeight: "bold" }}>
                      AssortNonRatio
                    </span>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4 control-label">
                      Packing Date:
                    </label>
                    <div className="col-md-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="date"
                        id="date"
                        defaultValue={packingDate}
                        value={packingDate}
                        onChange={(e) => {
                          setPackingDate(e.target.value);
                          setData([]);
                          setDetailData([]);
                          setTotalQty(0);
                          setTotalPcsQty(0);
                          setTotalCbm(0);
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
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
                          options={companyOption}
                          onChange={(e) => {
                            onChange(e.label);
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
                            loadFloor(e.value);
                            setData([]);
                            setDetailData([]);
                            setTotalQty(0);
                            setTotalPcsQty(0);
                            setTotalCbm(0);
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
                    <label className="control-label required">Floor:</label>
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
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setData([]);
                            setDetailData([]);
                            setTotalQty(0);
                            setTotalPcsQty(0);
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
            </div>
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
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setData([]);
                            setDetailData([]);
                            setTotalQty(0);
                            setTotalPcsQty(0);
                            setTotalCbm(0);
                            handleChangeBuyer(
                              selectedCompany.value,
                              selectedFloor.label,
                              e.value
                            );
                            loadStyle(
                              selectedCompany.value,
                              selectedFloor.label,
                              e.value,
                              0,
                              0
                            );
                            loadPo(
                              selectedCompany.value,
                              selectedFloor.label,
                              e.value,
                              0,
                              0,
                              0
                            );
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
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
                    <label className="col-md-4 control-label required">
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
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              setData([]);
                              setDetailData([]);
                              setTotalQty(0);
                              setTotalPcsQty(0);
                              setTotalCbm(0);
                              loadStyle(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                e.value,
                                0
                              );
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
                              setSelectedPo({ label: "", value: "" }),
                              setData([]),
                              setDetailData([]),
                              setTotalQty(0),
                              setTotalPcsQty(0),
                              setTotalCbm(0),
                              loadPo(
                                selectedCompany.value,
                                selectedFloor.label,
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
                    <label className="control-label required">PO:</label>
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
                              setTotalQty(0),
                              setTotalPcsQty(0),
                              setTotalCbm(0)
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
            </div>
            <div className="form-row">
              {data.length > 0 &&
              parseInt(
                data[0].PoWiseChallanCartonQty
                  ? data[0].PoWiseChallanCartonQty
                  : 0
              ) == 0 &&
              packingType != "AssortNonRatio" ? (
                <div className="form-group col-md-3">
                  <div className="row ">
                    <div className="col-lg-5 text-right">
                      <label className="control-label">
                        Po Wise All Delete:
                      </label>
                    </div>
                    <div className="col-lg-7">
                      <input
                        type="radio"
                        value="AllDeleteYes"
                        checked={poWiseDeleteType === "AllDeleteYes"}
                        onChange={handlePoWiseDeleteTypeChange}
                      />{" "}
                      <span style={{ color: "red", fontWeight: "bold" }}>
                        Yes
                      </span>
                      <input
                        style={{ marginLeft: "20px", color: "blue" }}
                        type="radio"
                        value="AllDeleteNo"
                        checked={poWiseDeleteType === "AllDeleteNo"}
                        onChange={handlePoWiseDeleteTypeChange}
                      />{" "}
                      <span style={{ color: "blue", fontWeight: "bold" }}>
                        No
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-group col-md-3"></div>
              )}

              {data.length > 0 ? (
                <div className="form-group col-md-6 bg-info">
                  <div className="form-row">
                    <div className="form-group col-md-2">
                      <div className="row p-1 d-flex flex-column">
                        <div className="col-lg-10 ">
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              color: "yellow",
                            }}
                          >
                            Send Ctn:
                          </label>
                        </div>
                        <div className="col-lg-10">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={
                              data.length > 0 ? data[0].PoWiseSendCartonQty : 0
                            }
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-2">
                      <div className="row p-1 d-flex flex-column">
                        <div className="col-lg-10 ">
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              color: "yellow",
                            }}
                          >
                            Received Ctn:
                          </label>
                        </div>
                        <div className="col-lg-10">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={
                              data.length > 0
                                ? data[0].PoWiseReceivedCartonQty
                                : 0
                            }
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-2">
                      <div className="row p-1 d-flex flex-column">
                        <div className="col-lg-10 ">
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              color: "yellow",
                            }}
                          >
                            Convrt Cnt:
                          </label>
                        </div>
                        <div className="col-lg-10">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={
                              data.length > 0
                                ? data[0].PoWiseRealPoCartonQty
                                : 0
                            }
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-2">
                      <div className="row p-1 d-flex flex-column">
                        <div className="col-lg-9 ">
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              color: "yellow",
                            }}
                          >
                            Challan Ctn:
                          </label>
                        </div>
                        <div className="col-lg-10">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={
                              data.length > 0
                                ? data[0].PoWiseChallanCartonQty
                                : 0
                            }
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group col-md-3">
                      <div className="row p-1 d-flex flex-column">
                        <div className="col-lg-9 ">
                          <label
                            className="control-label"
                            style={{
                              fontSize: "13px",
                              color: "yellow",
                            }}
                          >
                            Available Back Ctn:
                          </label>
                        </div>
                        <div className="col-lg-8">
                          <input
                            readOnly
                            type="text"
                            style={inputStyle1}
                            name="totalIssueQty"
                            min="0"
                            step="0.01"
                            value={availableBackCtn}
                            ref={register({ required: true })}
                            onChange={(e) => {}}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="form-group col-md-6"></div>
              )}

              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "2.5em",
                        borderRadius: "4px",
                      }}
                    >
                      {" "}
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
                    <button
                      type="button"
                      className="btn btn-info"
                      onClick={backToList}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                      style={{
                        borderRadius: "4px",
                      }}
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

      {isShow ? (
        <>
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
                        textTransform: "Uppercase",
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
                      maxBodyHeight: "450px",
                      minBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: 0,
                      addRowPosition: "first",
                    }}
                    editable={{
                      // onRowAdd: (newData) =>
                      //   new Promise((resolve, reject) => {
                      //     setTimeout(() => {
                      //       //handleRowAdd(newData, resolve);
                      //     }, 10);
                      //   }),
                      // onRowUpdate: (newData, oldData) =>
                      //   new Promise((resolve, reject) => {
                      //     setTimeout(() => {
                      //       handleRowUpdate(newData, oldData, resolve);
                      //       resolve();
                      //     }, 10);
                      //   }),
                      // isDeleteHidden: (row) => false,
                      isDeleteHidden: (row) =>
                        parseInt(row.RealPoConvertCartonQty) > 0 ||
                        parseInt(row.TotalChallanCartonQty) > 0,
                      onRowDelete: (deleteData) =>
                        new Promise((resolve, reject) => {
                          setTimeout(() => {
                            handleRowDelete(deleteData, resolve);
                            resolve();
                          }, 700);
                        }),
                    }}
                  />
                </Grid>
              </Grid>
              <div
                className="form-row bg-info pt-3 mb-0"
                style={{ borderRadius: "5px", marginTop: "7px" }}
              >
                <div className="form-group col-md-3"></div>
                <div className="form-group col-md-7">
                  <div className="row" style={{ color: "black" }}>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">
                        Total Back Carton:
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
                        value={TotalQty}
                        ref={register({ required: true })}
                      />
                    </div>
                    <div className="col-lg-2 text-right">
                      <label className="control-label">
                        Total Back PCS Qty:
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
                        value={TotalPcsQty}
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
                        value={TotalCbm}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-2">
                  <div className="form-row justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-warning"
                        style={{
                          fontSize: "11px",
                          borderRadius: "5px",
                          marginTop: "-4px",
                          marginBottom: "-5px",
                        }}
                        onClick={(e) => {
                          postAllData();
                          setIsSubmitDisabled(true);
                        }}
                        disabled={isSubmitDisabled}
                      >
                        {" "}
                        <i className="fa fa-floppy-o "></i>
                        process
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <LoaderBar />
      )}
    </>
  );
}
export default StickerWiseCtnBackProcess;
