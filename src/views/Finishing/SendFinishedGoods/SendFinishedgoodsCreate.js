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

function SendFinishedgoodsCreate() {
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
  const [totalDisplay, setTotalDisplay] = useState(false);
  const [searchDisplay, setSearchDisplay] = useState(false);
  const [isShow, setTIsShow] = useState(true);

  const [data, setData] = useState([]);
  const [detailData, setDetailData] = useState([]);
  const [masterId, setMasterId] = useState();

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
  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({
    label: "",
    value: "",
  });
  const [packingDate, setPackingDate] = useState("");
  const [sendDate, setSendDate] = useState(null);
  const [totalBalance, setTotalBalance] = useState(0);

  const [sendFromOption, setSendFromOption] = useState();
  const [selectedSentFrom, setSelectedSentForm] = useState({
    label: "",
    value: "",
  });



  useEffect(() => {
    loadSentFrom();
    loadCompany();
    getDate();
  }, []);

  const loadCompany = () => {
    instance
      .post(`SendFinishGoods/get_finishing_company/${
        encodeURIComponent(userId)}`)
      .then((res) => setCompanyOption(res.data.res));
  };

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

  const loadSentFrom = () => {
    instance
      .post(`Common/get_floor_id`)
      .then((res) => setSendFromOption(res.data.res));
  };

  const getCartonlistForSending = () => {
    var companyId = selectedCompany.value;
    var floor = selectedFloor.label;
    var param1 = selectedBuyer.value;
    var param2 = selectedSeason.value ? selectedSeason.value : 0;
    var param3 = selectedStyle.value ? selectedStyle.value : 0;
    var param4 = selectedPo.label ? selectedPo.label : 0;
    var param5 = sendDate;

    if (param1 && param5) {
      setTIsShow(false);

      setData([]);
      instance
        .post(
          `SendFinishGoods/get_cartonlist_for_sending/${
            encodeURIComponent(companyId)}/${
              encodeURIComponent(floor)}/${
                encodeURIComponent(param1)}/${
                  encodeURIComponent(param2)}/${
                    encodeURIComponent(param3)}/${
                      encodeURIComponent(param4)}/${
                        encodeURIComponent(param5)}`
        )
        .then((res) => {
          var Result = res.data.res;

          if (Result == null) {
            toast.error(`Data not found!!!`);
          } else {
            setData(JSON.parse(Result));
            setIsSubmitDisabled(false);
            setTotalDisplay(true);
            setSearchDisplay(true);

            var total = 0;
            JSON.parse(Result).forEach((e) => {
              total = parseInt(total) + parseInt(e.Balance ? e.Balance : 0);
            });

            setTotalBalance(parseInt(total));
          }
          setTIsShow(true);
        });
    } else {
      toast.error("Please Selected All the Required Fields");
    }
  };

  const loadFloor = (companyid) => {
    debugger;
    instance
      .post(`SendFinishGoods/get_finishing_floor/${
        encodeURIComponent(companyid)}`)
      .then((res) => {
        setFloorOption(res.data.res);
        console.log(res.data.res);
      });
  };

  const handleSelectChange = (row) => {
    //debugger
    setIsSubmitDisabled(false);
    var total = 0;
    row.forEach((e) => {
      total = parseInt(total) + parseInt(e.Balance ? e.Balance : 0);
    });

    setTotalBalance(parseInt(total));
    setDetailData([...row]);
  };

  const calculatePcb = (pPcsQty, pCartonQty) => {
    let vValue = parseInt(pPcsQty) / parseInt(pCartonQty);

    if (Number.isInteger(vValue)) {
      return vValue;
    } else {
      return vValue.toFixed(2);
    }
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
      title: "SEASON",
      field: "Season",
    },
    {
      title: "STYLE",
      field: "Style",
    },
    {
      title: "OPERATION",
      field: "Operation",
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
    // {
    //   title: "CBM",
    //   field: "cbm",
    // },

    {
      title: "PCS QTY",
      field: "PcsQty",
    },
    {
      title: "PCB",
      // field: "Status",
      render: (rowData) => (
        <div>{calculatePcb(rowData.PcsQty, rowData.CartonQty)}</div>
      ),
    },
    {
      title: "TOTAL CARTON",
      field: "CartonQty",
    },
    {
      title: "PREVIOUS TOTAL",
      field: "PreviousTotal",
    },
    {
      title: "SEND CARTON",
      field: "Balance",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={props.Balance}
            onChange={(e) => {
              var checkBalance =
                parseInt(props.CartonQty) - parseInt(props.PreviousTotal);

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
                props.Balance = parseInt(checkBalance);
                e.target.value = parseInt(checkBalance);
                setData((data) => [...data]);

                //Calculation totl send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) + parseInt(e.Balance ? e.Balance : 0);
                  }
                });
                setTotalBalance(parseInt(total));

                toast.error(
                  "Send Carton value cannot be more than total quantity"
                );
              } else {
                props.Balance = parseInt(value);
                setData((data) => [...data]);

                //Calculation total send carton
                var total = 0;
                data.forEach((e) => {
                  if (e.tableData.checked) {
                    total =
                      parseInt(total) + parseInt(e.Balance ? e.Balance : 0);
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
      title: "BALANCE",
      field: "Available",
      editable: "never",

      // render: (props, olddata) => {
      //   return (
      //     <input
      //       readOnly
      //       type="number"
      //       style={inputStyle}
      //       // defaultValue={
      //       //   parseInt(props.CartonQty) -
      //       //   (parseInt(props.Balance) + parseInt(props.PreviousTotal))
      //       // }
      //       value={
      //         parseInt(props.CartonQty) -
      //         (parseInt(props.Balance == null ? 0 : props.Balance) +
      //           parseInt(props.PreviousTotal))
      //       }
      //     />
      //   );
      // },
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
      title: "STATUS",
      field: "Status",
      render: (rowData) => (
        <div style={{ color: rowData.Status == "Assort" ? "#DA1884" : "Blue" }}>
          {rowData.Status}
        </div>
      ),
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
  ];

  const postAllData = () => {
    debugger;
    setIsSubmitDisabled(true);
    var DetailArray = [];

    data.forEach((data) => {
      if (data.tableData.checked && parseInt(data.Balance) >= 0) {
        let vValue = data.PerCartonWeight.toString();
        DetailArray.push({
          id: 0,
          sendingcartonmasterid: masterId,
          packingdate: sendDate,
          packingmasterid: data.PackingMasterId,
          packingdetailsid: data.PackingDetailsId,
          assortmasterid: data.AssortMasterId,
          assortcartonid: data.AssorCartonId ? data.AssorCartonId : 0,
          buyer: data.Buyer,
          season: data.Season,
          style: data.Style,
          po: data.PoNo,
          color: data.ColorId,
          size: data.SizeId,
          cbm: data.cbm ? data.cbm : 0,
          sendcartonqty: data.Balance,
          pcbid: data.PcbId,
          pcsPerCarton: data.PcsPerCarton,
          itemstatus: data.Status,
          cbmId: data.cbmId,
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
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    var totalSendCartonQty = 0;

    var masterData = {};

    masterData.id = 0;
    // masterData.id = data[0].SendMstId ? data[0].SendMstId : 0;
    masterData.sendChallanNo = data[0].SendChallanNo;
    masterData.sendingdate = sendDate;
    masterData.totalcartonqty = totalSendCartonQty;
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
      if (data.length > 0 && detailData.length > 0) {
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
              //   setIsSubmitDisabled(true);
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
    //setColorOption([]);
    //setSelectedColor({ label: "", value: "" });
    setPackingDate("");
    setTotalBalance(0);
    setSendFromOption([]);
    setSelectedSentForm({ label: "", value: "" });
    // setSendDate("");

    // loadBuyer();
    // loadStyle(0, 0, 0);
    // loadPo(0, 0, 0, 0);
    loadSentFrom();
    loadBuyer(0);
    getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
    setSearchDisplay(false);
  };

  const resetForm1 = (e) => {
    // setBuyerOption([]);
    // setSelectedCompany({ label: "", value: "" });
    // setSelectedFloor({ label: "", value: "" });
    // setFloorOption([]);
    // setSelectedBuyer({ label: "", value: "" });
    // setSeasonOption([]);
    // setSelectedSeason({ label: "", value: "" });
    // setStyleOption([]);
    // setSelectedStyle({ label: "", value: "" });
    // setPoOption([]);
    // setSelectedPo({ label: "", value: "" });
    //setColorOption([]);
    //setSelectedColor({ label: "", value: "" });
    setPackingDate("");
    setTotalBalance(0);
    setSendFromOption([]);
    setSelectedSentForm({ label: "", value: "" });
    // setSendDate("");

    // loadBuyer();
    // loadStyle(0, 0, 0);
    // loadPo(0, 0, 0, 0);
    loadSentFrom();

    //getDate();
    setData([]);
    setDetailData([]);
    setIsSubmitDisabled(true);
    setTotalDisplay(false);
    setSearchDisplay(false);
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
              <div className="form-group col-md-3" hidden>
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
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                  </div>
                </div>
              </div>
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
                          setData([]);
                          setTotalBalance(0);
                          setIsSubmitDisabled(true);
                          setTotalDisplay(false);
                          setSearchDisplay(false);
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
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            resetForm1();

                            loadFloor(e.value);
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
                            setColorOption([]);
                            setSelectedColor({ label: "", value: "" });
                            resetForm1();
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
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            resetForm1();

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

                              loadStyle(
                                selectedCompany.value,
                                selectedFloor.label,
                                selectedBuyer.value,
                                e.value,
                                0
                              );
                              resetForm1();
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
                              resetForm1(),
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
                            debugger;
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
                              resetForm1()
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
          {searchDisplay && (
            <div>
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
                              Challan No:
                            </label>
                          </div>
                          <div className="col-lg-8">
                            <input
                              readOnly
                              defaultValue={
                                data.length > 0 ? data[0].SendChallanNo : ""
                              }
                              value={
                                data.length > 0 ? data[0].SendChallanNo : ""
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="form-group col-md-3"></div>
                      <div className="form-group col-md-3"></div>
                      <div className="form-group col-md-3">
                        <div className="row  bg-info p-2 mr-3 ">
                          <div className="col-lg-5 text-right">
                            <label className="control-label">
                              Total Send Carton:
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
                      maxBodyHeight: "480px",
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
                      Send
                    </button>
                    <button className="btn btn-danger" onClick={resetForm1}>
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
      ) : (
        <LoaderBar />
      )}
    </>
  );
}
export default SendFinishedgoodsCreate;
