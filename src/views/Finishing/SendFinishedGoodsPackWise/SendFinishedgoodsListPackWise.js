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

function SendFinishedgoodsListPackWise() {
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
  const [packingType, setPackingType] = useState("Solid");

  const [TotalCartonQty, setTotalCartonQty] = useState(0);
  const [TakeTotalQty, setTakeTotalQty] = useState(0);
  const [TakeTotalPcsQty, setTakeTotalPcsQty] = useState(0);
  const [TakeTotalCbm, setTakeTotalCbm] = useState(0);
  const [packingDate, setPackingDate] = useState(null);
  const [sendDate, setSendDate] = useState(null);

  useEffect(() => {
    // const reloadCount = localStorage.getItem("SendFinishedgoodsListPackWise");
    // if (reloadCount < 1) {
    //   localStorage.setItem(
    //     "SendFinishedgoodsListPackWise",
    //     String(reloadCount + 1)
    //   );
    //   window.location.reload();
    // } else {
    //   localStorage.removeItem("SendFinishedgoodsListPackWise");
    // }
    getDate();
    loadCompany();
  }, []);

  const getDate = () => {
    let d = new Date();

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setSendDate(today);
  };

  const loadCompany = () => {
    instance
      .post(`SendFinishGoods/get_finishing_company/${
        encodeURIComponent(userId)}`)
      .then((res) => setCompanyOption(res.data.res));
  };

  const loadFloor = (companyid) => {
    instance
      .post(`SendFinishGoods/get_finishing_floor/${
        encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const loadBuyer = (floor) => {
    var company = selectedCompany.value;
    return instance
      .post(`SendFinishGoods/get_finishing_buyer/${
        encodeURIComponent(company)}/${
          encodeURIComponent(floor)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (company, floor, value) => {
    instance
      .post(`SendFinishGoods/get_finishing_season/${
        encodeURIComponent(company)}/${
          encodeURIComponent(floor)}/${
            encodeURIComponent(value)}`)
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
        `SendFinishGoods/get_finishing_style/${
          encodeURIComponent(company)}/${
            encodeURIComponent(floor)}/${
              encodeURIComponent(param1)}/${
                encodeURIComponent(param2)}/${
                  encodeURIComponent(param3)}`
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
        `SendFinishGoods/get_finishing_po/${
          encodeURIComponent(company)}/${
            encodeURIComponent(floor)}/${
              encodeURIComponent(param1)}/${
                encodeURIComponent(param2)}/${
                  encodeURIComponent(param3)}/${
                    encodeURIComponent(param4)}`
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

    if (companyId && floor && param1 && param5) {
      setTIsShow(false);

      setData([]);
      instance
        .post(
          `SendFinishGoods/get_cartonlist_pack_wise_for_sending/${
            encodeURIComponent(companyId)}/${
              encodeURIComponent(floor)}/${
                encodeURIComponent(param1)}/${
                  encodeURIComponent(param2)}/${
                    encodeURIComponent(param3)}/${
                      encodeURIComponent(param4)}/${
                        encodeURIComponent(param5)}/${
                          encodeURIComponent(param6)}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setIsSubmitDisabled(false);
            let vTotalCartonQty = 0;
            JSON.parse(Result).map((e) => {
              vTotalCartonQty =
                parseInt(vTotalCartonQty) + parseInt(e.TotalCartonQty);
            });
            setTotalCartonQty(parseInt(vTotalCartonQty));
            setTakeTotalQty(0);
            setTakeTotalPcsQty(0);
            setTakeTotalCbm(0);
          }
          setTIsShow(true);
        });
    } else {
      toast.error("Please Selected All Required Fields");
    }
  };

  const handlePackingTypeChange = (e) => {
    setPackingType(e.target.value);
    setData([]);
    setDetailData([]);
    setTakeTotalQty(0);
    setTakeTotalPcsQty(0);
    setTakeTotalCbm(0);
  };

  const handleSelectChange = (row) => {
    setIsSubmitDisabled(false);
    let vTotalQty = 0;
    let vTotalPcsQty = 0;
    let vTotalCbm = 0;

    data.forEach((e) => {
      if (e.tableData.checked == true) {
        vTotalQty =
          parseInt(vTotalQty) + parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0);
        vTotalPcsQty =
          parseInt(vTotalPcsQty) +
          parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
            parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
        vTotalCbm =
          parseFloat(vTotalCbm) +
          parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
            parseFloat(e.PerCbm ? e.PerCbm : 0);
      }
    });

    setTakeTotalQty(vTotalQty);
    setTakeTotalPcsQty(vTotalPcsQty);
    setTakeTotalCbm(parseFloat(vTotalCbm).toFixed(3));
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
      title: "ID",
      field: "CombineId",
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
      title: "entry By",
      field: "entryBy",
      render: (rowData) => (
        <div style={{ color: "blue", fontWeight: "Bold" }}>
          {rowData.entryBy}
        </div>
      ),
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
      title: "po",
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
      title: "Tot Pcs Qty",
      field: "TotalPcsQty",
    },
    {
      title: "pcb",
      field: "PcsPerCarton",
    },
    {
      title: `${
        packingType == "AssortNonRatio" ? "Assort" : packingType
      } Ctn Qty`,
      field: "TotalCartonQty",
      // render: (rowData) => (
      //   <div
      //     style={{
      //       color: "red",
      //       fontSize: "18px",
      //       fontWeight: "Bold",
      //       backgroundColor: "#F4C0C8",
      //     }}
      //   >
      //     {rowData.TotalCartonQty}
      //   </div>
      // ),
    },
    {
      title: "previous send ctn qty",
      field: "TotalSendCartonQty",
    },
    {
      title: "take CARTON",
      field: "TakeCartonQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyleTabColumn}
            defaultValue={props.TakeCartonQty ? props.TakeCartonQty : ""}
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
              setIsSubmitDisabled(false);
              debugger;
              if (parseInt(value) > parseInt(props.AvailableCarton)) {
                props.TakeCartonQty = parseInt(props.AvailableCarton);
                e.target.value = parseInt(props.AvailableCarton);
                setData((data) => [...data]);

                //Calculation total carton
                let vTotalQty = 0;
                let vTotalPcsQty = 0;
                let vTotalCbm = 0;

                data.forEach((e) => {
                  if (e.tableData.checked == true) {
                    vTotalQty =
                      parseInt(vTotalQty) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0);
                    vTotalPcsQty =
                      parseInt(vTotalPcsQty) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
                        parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
                    vTotalCbm =
                      parseFloat(vTotalCbm) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTakeTotalQty(vTotalQty);
                setTakeTotalPcsQty(vTotalPcsQty);
                setTakeTotalCbm(parseFloat(vTotalCbm).toFixed(3));

                toast.error(
                  "Back Carton quantity cannot be more than packing quantity"
                );
              } else {
                props.TakeCartonQty = parseInt(value);
                setData((data) => [...data]);

                //Calculation total carton
                let vTotalQty = 0;
                let vTotalPcsQty = 0;
                let vTotalCbm = 0;

                data.forEach((e) => {
                  if (e.tableData.checked == true) {
                    vTotalQty =
                      parseInt(vTotalQty) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0);
                    vTotalPcsQty =
                      parseInt(vTotalPcsQty) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
                        parseInt(e.PcsPerCarton ? e.PcsPerCarton : 0);
                    vTotalCbm =
                      parseFloat(vTotalCbm) +
                      parseInt(e.TakeCartonQty ? e.TakeCartonQty : 0) *
                        parseFloat(e.PerCbm ? e.PerCbm : 0);
                  }
                });
                setTakeTotalQty(vTotalQty);
                setTakeTotalPcsQty(vTotalPcsQty);
                setTakeTotalCbm(parseFloat(vTotalCbm).toFixed(3));
              }
            }}
          />
        );
      },
    },
    {
      title: "Available Carton",
      field: "AvailableCarton",
      render: (rowData) => (
        <div
          style={{
            color: "red",
            fontSize: "18px",
            fontWeight: "Bold",
            backgroundColor: "#F4C0C8",
          }}
        >
          {rowData.AvailableCarton}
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
      title: "DeliveryPlace",
      field: "DeliveryPlace",
    },
    {
      title: "ITEM NUMBER",
      field: "ItemNumber",
    },
  ];

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.TakeCartonQty) > 0) {
        DetailArray.push({
          id: 0,
          sendingcartonmasterid: 0,
          packingdate: data.PackingDate,
          stickermasterid: data.StickerMasterId,
          stickerdetailsid: data.StickerDetailsId,
          packingmasterid: data.PackingMasterId ? data.PackingMasterId : 0,
          packingdetailsid: data.PackingDetailsId ? data.PackingDetailsId : 0,
          assortmasterid: data.AssortMasterId ? data.AssortMasterId : 0,
          assortcartonid: data.AssortDetailsId ? data.AssortDetailsId : 0,
          buyer: data.Buyer,
          season: data.Season,
          style: data.Style,
          po: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          cbm: data.PerCbm
            ? parseFloat(data.PerCbm * parseInt(data.TakeCartonQty).toFixed(3))
            : 0,
          sendcartonqty: parseInt(data.TakeCartonQty),
          pcbid: data.PcbId,
          pcsPerCarton: data.PcsPerCarton,
          itemstatus: data.Status,
          cbmId: data.CbmId,
          active: 1,
          comments: "",
          shipdate: data.ShipDate ? data.ShipDate : null,
          pcd: data.PCD ? data.PCD : null,
          buydate: data.BuyDate ? data.BuyDate : null,
          protono: data.ProtoNo,
          setcode: data.SetCode,
          destinationplace: data.DestinationPlace,
          deliveryplace: "",
          itemnumber: data.ItemNumber,
          percartonweight: data.PerCartonWeight
            ? data.PerCartonWeight.toString()
            : "",
          companyid: selectedCompany.value,
          floorname: selectedFloor.label,
          seasonid: data.SeasonId.toString(),
          styleid: data.StyleId.toString(),
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var masterData = {};

    masterData.id = 0;
    // masterData.id = data[0].SendMstId ? data[0].SendMstId : 0;
    masterData.sendChallanNo = data[0].SendChallanNo;
    masterData.sendingdate = sendDate;
    masterData.totalcartonqty = 0;
    masterData.sentCompany = selectedCompany.value;
    masterData.sentFloor = selectedFloor.label;
    masterData.status = 0;
    masterData.comments = "";
    masterData.active = 1;
    masterData.ssogno = 0;
    masterData.comments = "";
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

    debugger;
    if (sendDate) {
      if (data.length > 0 && DetailArray.length > 0) {
        instance
          .post(
            "SendFinishGoods/AddUpdateSendFinishGoodsMaster",
            JSON.stringify(master)
          )
          .then((res) => {
            debugger;
            var vMasterId = parseInt(res.data.res);
            if (parseInt(vMasterId) > 0) {
              toast.success(`Successfully Saved`);
              setIsSubmitDisabled(true);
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
    setTakeTotalQty(0);
    setTakeTotalPcsQty(0);
    setTakeTotalCbm(0);
    setPackingType("Solid");
    setPackingDate("");
    setIsSubmitDisabled(true);
  };

  const resetForm1 = (e) => {
    setData([]);
    setDetailData([]);
    setTotalCartonQty(0);
    setTakeTotalQty(0);
    setTakeTotalPcsQty(0);
    setTakeTotalCbm(0);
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
                          setTakeTotalQty(0);
                          setTakeTotalPcsQty(0);
                          setTakeTotalCbm(0);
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
                            setTakeTotalQty(0);
                            setTakeTotalPcsQty(0);
                            setTakeTotalCbm(0);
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
                            setTakeTotalQty(0);
                            setTakeTotalPcsQty(0);
                            setTakeTotalCbm(0);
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
                            setTakeTotalQty(0);
                            setTakeTotalPcsQty(0);
                            setTakeTotalCbm(0);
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
                    <label className="col-md-4 control-label">Season:</label>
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
                              setTakeTotalQty(0);
                              setTakeTotalPcsQty(0);
                              setTakeTotalCbm(0);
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
                              setPoOption([]),
                              setSelectedPo({ label: "", value: "" }),
                              setData([]),
                              setDetailData([]),
                              setTakeTotalQty(0),
                              setTakeTotalPcsQty(0),
                              setTakeTotalCbm(0),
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
                              setTakeTotalQty(0),
                              setTakeTotalPcsQty(0),
                              setTakeTotalCbm(0)
                            )
                          }
                          onInputChange={(e, value) => {
                            if (value !== "") {
                              debugger;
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
              {data.length > 0 ? (
                <>
                  <div className="form-group col-md-3">
                    <div className="form-horizontal">
                      <div className="row form-group">
                        <label className="col-md-4 control-label required">
                          Send Date:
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
                        <div
                          style={{
                            paddingTop: "7px",
                            paddingLeft: "50px",
                          }}
                        >
                          Challan No:
                          <input
                            style={{
                              color: "blue",
                              marginLeft: "38px",
                              // width: "248px",
                            }}
                            readOnly
                            defaultValue={
                              data.length > 0 ? data[0].SendChallanNo : ""
                            }
                            value={data.length > 0 ? data[0].SendChallanNo : ""}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="form-group col-md-6"
                    style={{ backgroundColor: "#8A8A90" }}
                  >
                    <div className="form-row">
                      <div className="form-group col-md-3">
                        <div className="row p-1 d-flex flex-column">
                          <div className="col-lg-10 ">
                            <label
                              className="control-label"
                              style={{
                                fontSize: "14px",
                                color: "yellow",
                              }}
                            >
                              Tot Carton Qty:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <input
                              readOnly
                              type="text"
                              style={inputStyle}
                              name="totalIssueQty"
                              min="0"
                              step="0.01"
                              value={TotalCartonQty ? TotalCartonQty : 0}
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
                                fontSize: "14px",
                                color: "yellow",
                              }}
                            >
                              Tot Take Cnt Qty:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <input
                              readOnly
                              type="text"
                              style={inputStyle}
                              name="totalIssueQty"
                              min="0"
                              step="0.01"
                              value={TakeTotalQty ? TakeTotalQty : 0}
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
                                fontSize: "14px",
                                color: "yellow",
                              }}
                            >
                              Tot Take PCS Qty:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <input
                              readOnly
                              type="text"
                              style={inputStyle}
                              name="totalIssueQty"
                              min="0"
                              step="0.01"
                              value={TakeTotalPcsQty ? TakeTotalPcsQty : 0}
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
                                fontSize: "14px",
                                color: "yellow",
                              }}
                            >
                              Tot Take CBM:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <input
                              readOnly
                              type="text"
                              style={inputStyle}
                              name="totalIssueQty"
                              min="0"
                              step="0.01"
                              value={TakeTotalCbm ? TakeTotalCbm : 0}
                              ref={register({ required: true })}
                              onChange={(e) => {}}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="form-group col-md-9"></div>
              )}

              <div className="form-group col-md-3">
                <div className="row justify-content-end">
                  <div className="pull-right" style={{ marginRight: "1em" }}>
                    <button
                      className="btn btn-primary"
                      onClick={getCartonlistForSending}
                      style={{
                        marginLeft: "2.5em",
                      }}
                    >
                      {" "}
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
                      maxBodyHeight: "420px",
                      minBodyHeight: "300px",
                      overflowY: "inherit",
                      actionsColumnIndex: -1,
                      addRowPosition: "first",
                    }}
                    // editable={{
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
                    //   onRowDelete: (deleteData) =>
                    //     new Promise((resolve, reject) => {
                    //       setTimeout(() => {
                    //         handleRowDelete(deleteData, resolve);
                    //         resolve();
                    //       }, 700);
                    //     }),
                    // }}
                  />
                </Grid>
              </Grid>
              <div
                className="form-row  pt-1 mb-0"
                style={{ borderRadius: "5px", marginTop: "7px" }}
              >
                {/* <div className="form-group col-md-3"></div> */}
                {/* <div className="form-group col-md-7">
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
                </div> */}
                <div className="form-group col-md-12">
                  <div className="form-row justify-content-end">
                    <div
                      className="pull-right"
                      style={{ marginRight: "1.5em" }}
                    >
                      <button
                        className="btn btn-primary"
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
                        submit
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
export default SendFinishedgoodsListPackWise;
